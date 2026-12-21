const galleryEl = document.getElementById('gallery-grid');
const ledgerEl = document.getElementById('ledger-table');
const exhibitionView = document.getElementById('exhibition-view');
const ledgerView = document.getElementById('ledger-view');
const ledgerFloat = document.getElementById('ledger-float');
const ledgerFloatFrame = document.getElementById('ledger-float-frame');
const tagBarEl = document.getElementById('tag-bar');
const searchInput = document.getElementById('search-input');
const navCountEl = document.getElementById('nav-count');
const bannerEl = document.getElementById('status-banner');
const toastEl = document.getElementById('toast');
const openFeaturedBtn = document.getElementById('open-featured-btn');
const spotlightEl = document.getElementById('spotlight');
const scrollBarEl = document.getElementById('scroll-progress');

/* Inspector Dialog Elements */
const inspDialog = document.getElementById('inspector-dialog');
const inspStyleEl = document.getElementById('insp-style');
const inspTitleEl = document.getElementById('insp-title');
const inspIframe = document.getElementById('insp-iframe');
const inspOpenExt = document.getElementById('insp-open-ext');
const inspCloseBtn = document.getElementById('insp-close-btn');
const inspPreviewPane = document.getElementById('insp-preview-pane');
const inspPromptPane = document.getElementById('insp-prompt-pane');
const vpStage = document.getElementById('vp-stage');
const vpSwitcher = document.getElementById('vp-switcher');
const inspPurposeEl = document.getElementById('insp-purpose');
const inspFontsEl = document.getElementById('insp-fonts');
const inspSwatchesEl = document.getElementById('insp-swatches');
const inspCssVarsEl = document.getElementById('insp-css-vars');
const promptBodyEl = document.getElementById('prompt-body');
const copyPromptBtn = document.getElementById('copy-prompt-btn');

let allDesigns = [];
let activeTag = 'all';
let activeView = 'grid';
let currentPromptText = '';
let toastTimer = null;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastEl.hidden = true; }, 1800);
}

function showBanner(html) {
  bannerEl.innerHTML = html;
  bannerEl.hidden = false;
  const retry = bannerEl.querySelector('[data-retry-live]');
  if (retry) retry.addEventListener('click', () => { bannerEl.hidden = true; loadDesigns(); });
}

function hideBanner() {
  bannerEl.hidden = true;
  bannerEl.innerHTML = '';
}

async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`Copied ${label}`);
  } catch {
    showToast('Clipboard unavailable — copy manually');
  }
}

/* Cursor spotlight + scroll progress bar */
window.addEventListener('pointermove', (e) => {
  spotlightEl.style.setProperty('--mx', `${e.clientX}px`);
  spotlightEl.style.setProperty('--my', `${e.clientY}px`);
}, { passive: true });

window.addEventListener('scroll', () => {
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  scrollBarEl.style.transform = `scaleX(${Math.min(1, window.scrollY / max)})`;
}, { passive: true });

/* Magnetic buttons */
document.querySelectorAll('[data-magnetic]').forEach((el) => {
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
    const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
    el.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
  });
  el.addEventListener('pointerleave', () => { el.style.transform = ''; });
});

/* View mode toggle */
document.querySelectorAll('.view-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeView = btn.dataset.view;
    document.querySelectorAll('.view-btn').forEach((b) => {
      const on = b === btn;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    exhibitionView.hidden = activeView !== 'grid';
    ledgerView.hidden = activeView !== 'ledger';
    if (activeView === 'grid') scaleAllPreviews();
  });
});

/* Dynamic iframe scaling so 1280x800 ALWAYS fills the exact stage width */
function scaleIframe(stage) {
  const iframe = stage.querySelector('iframe');
  if (!iframe) return;
  const w = stage.clientWidth;
  if (w > 0) {
    const scale = w / 1280;
    iframe.style.transform = `scale(${scale.toFixed(4)})`;
  }
}

const stageResizeObserver = new ResizeObserver((entries) => {
  entries.forEach((entry) => scaleIframe(entry.target));
});

function scaleAllPreviews() {
  document.querySelectorAll('.preview-stage').forEach(scaleIframe);
}

/* Scroll reveal for exhibition cards */
const cardRevealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      cardRevealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

/* Fetch & Fallback Loading */
const delay = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchLiveDesigns() {
  const listRes = await fetch('./designs-list.json', { cache: 'no-store' });
  if (!listRes.ok) throw new Error(`HTTP ${listRes.status}`);
  const slugs = await listRes.json();
  const loaded = await Promise.all(
    slugs.map(async (slug) => {
      try {
        const res = await fetch(`../designs/${slug}/design.json`, { cache: 'no-store' });
        if (!res.ok) throw new Error(`Missing design.json for ${slug}`);
        return { ...(await res.json()), slug };
      } catch {
        return null;
      }
    })
  );
  return loaded.filter(Boolean);
}

function applyDesigns(designs) {
  allDesigns = designs;
  navCountEl.textContent = String(allDesigns.length);
  renderTags();
  renderGallery();
  renderLedger();
}

function useFallback(reasonHtml) {
  const fallback = Array.isArray(window.__STUDIO_FALLBACK_DESIGNS__) ? window.__STUDIO_FALLBACK_DESIGNS__ : [];
  if (fallback.length) {
    applyDesigns(fallback);
    showBanner(`${reasonHtml} Showing cached plates (${fallback.length}). <button type="button" data-retry-live style="margin-left:0.5rem;padding:0.2rem 0.6rem;border:1px solid currentColor;background:transparent;color:inherit;font:inherit;cursor:pointer;">Retry Live</button>`);
  } else {
    showBanner(reasonHtml);
  }
}

async function loadDesigns() {
  if (window.location.protocol === 'file:') {
    useFallback('<strong>Offline preview mode:</strong> Run <code>start-dashboard.bat</code> for live <code>prompt.md</code> loading.');
    return;
  }
  let lastErr = null;
  for (let i = 0; i < 2; i++) {
    try {
      const live = await fetchLiveDesigns();
      hideBanner();
      applyDesigns(live);
      return;
    } catch (err) {
      lastErr = err;
      if (i === 0) await delay(500);
    }
  }
  useFallback(`<strong>Server unreachable (${lastErr?.message || 'failed'}):</strong> Run <code>start-dashboard.bat</code>.`);
}

function renderTags() {
  const tags = new Set(['all']);
  allDesigns.forEach((d) => (d.tags || []).forEach((t) => tags.add(t)));
  tagBarEl.innerHTML = '';
  tags.forEach((tag) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `tag-pill${tag === activeTag ? ' active' : ''}`;
    btn.textContent = tag === 'all' ? 'All' : tag;
    btn.addEventListener('click', () => {
      activeTag = tag;
      renderTags();
      renderGallery();
      renderLedger();
    });
    tagBarEl.appendChild(btn);
  });
}

function matches(design) {
  const q = searchInput.value.trim().toLowerCase();
  if (activeTag !== 'all' && !(design.tags || []).includes(activeTag)) return false;
  if (!q) return true;
  return [
    design.name, design.style, design.purpose, design.summary, design.description,
    ...(design.tags || []), ...(design.fonts || [])
  ].join(' ').toLowerCase().includes(q);
}

function renderGallery() {
  const list = allDesigns.filter(matches);
  galleryEl.innerHTML = '';
  if (!list.length) {
    galleryEl.innerHTML = '<p style="color:var(--muted);font-family:var(--font-mono);font-size:0.84rem;">No plates match your search.</p>';
    return;
  }

  list.forEach((design, idx) => {
    const isFlagship = idx === 0 && activeTag === 'all' && !searchInput.value.trim();
    const card = document.createElement('article');
    card.className = `card${isFlagship ? ' is-flagship' : ''}`;

    const fontsHtml = (design.fonts || []).map((f) => `<span class="font-chip">${f}</span>`).join('');
    const swatchesHtml = (design.colors || []).map((hex) => `
      <button type="button" class="swatch-btn" data-hex="${hex}" title="Copy ${hex}">
        <span class="swatch-dot" style="background:${hex}"></span>
        <span>${hex}</span>
      </button>
    `).join('');

    card.innerHTML = `
      <div class="preview-stage" data-inspect="${design.slug}">
        <iframe src="../designs/${design.slug}/index.html" title="${design.name} preview" loading="lazy" tabindex="-1"></iframe>
        <div class="preview-overlay">
          <span class="plate-num${isFlagship ? ' plate-flagship' : ''}">${isFlagship ? 'FLAGSHIP — ' : ''}PLATE ${String(idx + 1).padStart(2, '0')}</span>
          <span class="plate-num">${design.style}</span>
        </div>
        <span class="preview-hover-cta">Inspect Theater ↗</span>
      </div>
      <div class="card-body">
        <div>
          <div class="card-kicker">${design.style}</div>
          <div class="card-head">
            <h2>${design.name}</h2>
            <div class="card-purpose">${design.purpose}</div>
          </div>
          <p class="card-desc" style="margin-top:0.8rem;">${design.summary || design.description || ''}</p>
        </div>
        <div class="card-meta-strip">
          <div class="font-list">${fontsHtml}</div>
          <div class="swatches">${swatchesHtml}</div>
          <div class="card-actions">
            <button type="button" class="btn-mag btn-primary" data-inspect="${design.slug}">Inspect Live</button>
            <button type="button" class="btn-mag btn-ghost" data-prompt="${design.slug}">Prompt &amp; Tokens</button>
            <a class="btn-mag btn-ghost" href="../designs/${design.slug}/index.html" target="_blank" rel="noopener" style="flex:0 0 auto;">↗</a>
          </div>
        </div>
      </div>
    `;

    card.querySelectorAll('.swatch-btn').forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation();
      copyText(b.dataset.hex, b.dataset.hex);
    }));
    card.querySelectorAll('[data-inspect]').forEach((el) => el.addEventListener('click', () => openInspector(design, 'preview')));
    card.querySelectorAll('[data-prompt]').forEach((el) => el.addEventListener('click', () => openInspector(design, 'prompt')));

    galleryEl.appendChild(card);
    const stage = card.querySelector('.preview-stage');
    stageResizeObserver.observe(stage);
    requestAnimationFrame(() => scaleIframe(stage));
    cardRevealObserver.observe(card);
  });
}

function renderLedger() {
  const list = allDesigns.filter(matches);
  ledgerEl.innerHTML = '';
  list.forEach((design, idx) => {
    const row = document.createElement('div');
    row.className = 'ledger-row';
    const colorsHtml = (design.colors || []).map((c) => `<span class="ledger-color-dot" style="background:${c}"></span>`).join('');
    row.innerHTML = `
      <span class="ledger-idx">${String(idx + 1).padStart(2, '0')}</span>
      <span class="ledger-name">${design.name}</span>
      <span class="ledger-style">${design.style}</span>
      <span class="ledger-fonts">${(design.fonts || []).join(' · ')}</span>
      <span class="ledger-colors">${colorsHtml}</span>
      <span class="ledger-cta">Inspect ↗</span>
    `;
    row.addEventListener('click', () => openInspector(design, 'preview'));
    row.addEventListener('pointerenter', () => {
      ledgerFloatFrame.src = `../designs/${design.slug}/index.html`;
      ledgerFloat.classList.add('is-visible');
    });
    row.addEventListener('pointermove', (e) => {
      ledgerFloat.style.left = `${Math.min(window.innerWidth - 340, e.clientX + 24)}px`;
      ledgerFloat.style.top = `${Math.min(window.innerHeight - 220, e.clientY + 18)}px`;
    });
    row.addEventListener('pointerleave', () => ledgerFloat.classList.remove('is-visible'));
    ledgerEl.appendChild(row);
  });
}

/* Inspector Theater */
function switchInspectorTab(tab) {
  document.querySelectorAll('.insp-tab').forEach((b) => {
    const on = b.dataset.tab === tab;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', String(on));
  });
  inspPreviewPane.hidden = tab !== 'preview';
  inspPromptPane.hidden = tab !== 'prompt';
  vpSwitcher.style.visibility = tab === 'preview' ? 'visible' : 'hidden';
}

document.querySelectorAll('.insp-tab').forEach((b) => b.addEventListener('click', () => switchInspectorTab(b.dataset.tab)));

document.querySelectorAll('.vp-btn').forEach((b) => {
  b.addEventListener('click', () => {
    document.querySelectorAll('.vp-btn').forEach((o) => {
      const on = o === b;
      o.classList.toggle('active', on);
      o.setAttribute('aria-pressed', String(on));
    });
    vpStage.style.width = b.dataset.vp;
  });
});

async function openInspector(design, initialTab = 'preview') {
  inspStyleEl.textContent = `${design.style} — designs/${design.slug}/`;
  inspTitleEl.textContent = design.name;
  inspOpenExt.href = `../designs/${design.slug}/index.html`;
  inspIframe.src = `../designs/${design.slug}/index.html`;
  inspPurposeEl.textContent = design.purpose;
  inspFontsEl.innerHTML = (design.fonts || []).map((f) => `<span class="font-chip">${f}</span>`).join('');
  inspSwatchesEl.innerHTML = (design.colors || []).map((hex) => `
    <button type="button" class="swatch-btn" data-hex="${hex}">
      <span style="display:inline-flex;align-items:center;gap:0.45rem;"><span class="swatch-dot" style="background:${hex}"></span>${hex}</span>
      <span style="color:var(--muted);">Copy</span>
    </button>
  `).join('');
  inspSwatchesEl.querySelectorAll('.swatch-btn').forEach((btn) => btn.addEventListener('click', () => copyText(btn.dataset.hex, btn.dataset.hex)));

  const c = design.colors || ['#000000', '#FFFFFF', '#E0532C'];
  inspCssVarsEl.textContent = `:root {\n  --ground: ${c[0]};\n  --ink: ${c[1]};\n  --accent: ${c[2]};\n}`;

  switchInspectorTab(initialTab);
  inspDialog.showModal();

  promptBodyEl.textContent = 'Loading prompt...';
  currentPromptText = '';
  try {
    const res = await fetch(`../designs/${design.slug}/prompt.md`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    currentPromptText = await res.text();
    promptBodyEl.textContent = currentPromptText;
  } catch {
    currentPromptText = design.fallbackPrompt || `Could not load designs/${design.slug}/prompt.md.`;
    promptBodyEl.textContent = currentPromptText;
  }
}

inspCloseBtn.addEventListener('click', () => { inspDialog.close(); inspIframe.src = 'about:blank'; });
inspDialog.addEventListener('click', (e) => {
  if (e.target === inspDialog) { inspDialog.close(); inspIframe.src = 'about:blank'; }
});
copyPromptBtn.addEventListener('click', () => { if (currentPromptText) copyText(currentPromptText, 'prompt'); });
openFeaturedBtn.addEventListener('click', () => { if (allDesigns[0]) openInspector(allDesigns[0], 'preview'); });
searchInput.addEventListener('input', () => { renderGallery(); renderLedger(); });

loadDesigns();
