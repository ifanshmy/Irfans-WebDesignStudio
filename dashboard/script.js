const galleryEl = document.getElementById('gallery-grid');
const tagBarEl = document.getElementById('tag-bar');
const searchInput = document.getElementById('search-input');
const countEl = document.getElementById('design-count');
const bannerEl = document.getElementById('status-banner');
const dialogEl = document.getElementById('prompt-dialog');
const dialogStyleEl = document.getElementById('dialog-style');
const dialogTitleEl = document.getElementById('dialog-title');
const promptBodyEl = document.getElementById('prompt-body');
const copyPromptBtn = document.getElementById('copy-prompt-btn');
const closeDialogBtn = document.getElementById('close-dialog-btn');
const toastEl = document.getElementById('toast');

let allDesigns = [];
let activeTag = 'all';
let currentPromptText = '';
let toastTimer = null;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 1800);
}

function showBanner(html) {
  bannerEl.innerHTML = html;
  bannerEl.hidden = false;
  const retryBtn = bannerEl.querySelector('[data-retry-live]');
  if (retryBtn) {
    retryBtn.addEventListener('click', () => {
      bannerEl.hidden = true;
      loadDesigns();
    });
  }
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

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchLiveDesigns() {
  const listRes = await fetch('./designs-list.json', { cache: 'no-store' });
  if (!listRes.ok) throw new Error(`HTTP ${listRes.status} loading designs-list.json`);
  const slugs = await listRes.json();

  const loaded = await Promise.all(
    slugs.map(async (slug) => {
      try {
        const res = await fetch(`../designs/${slug}/design.json`, { cache: 'no-store' });
        if (!res.ok) throw new Error(`Missing design.json for ${slug}`);
        const data = await res.json();
        return { ...data, slug };
      } catch (err) {
        console.error(err);
        return null;
      }
    })
  );
  return loaded.filter(Boolean);
}

function applyDesigns(designs) {
  allDesigns = designs;
  countEl.textContent = String(allDesigns.length);
  renderTags();
  renderGallery();
}

function useFallback(reasonHtml) {
  const fallback = Array.isArray(window.__STUDIO_FALLBACK_DESIGNS__)
    ? window.__STUDIO_FALLBACK_DESIGNS__
    : [];
  if (fallback.length > 0) {
    applyDesigns(fallback);
    showBanner(
      `${reasonHtml} Showing cached gallery metadata (${fallback.length} designs). <button type="button" data-retry-live style="margin-left:0.5rem;padding:0.25rem 0.6rem;border:1px solid currentColor;border-radius:4px;background:transparent;color:inherit;font:inherit;cursor:pointer;">Retry Live Load</button>`
    );
  } else {
    showBanner(reasonHtml);
  }
}

async function loadDesigns() {
  if (window.location.protocol === 'file:') {
    useFallback(
      '<strong>Offline preview mode:</strong> Open via <code>start-dashboard.bat</code> (or <code>python -m http.server 8080</code>) at <code>http://localhost:8080/dashboard/</code> to load live <code>design.json</code> &amp; <code>prompt.md</code>.'
    );
    return;
  }

  let lastErr = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const live = await fetchLiveDesigns();
      hideBanner();
      applyDesigns(live);
      return;
    } catch (err) {
      lastErr = err;
      if (attempt === 0) await delay(600);
    }
  }

  useFallback(
    `<strong>Live server unreachable (${lastErr?.message || 'fetch failed'}):</strong> Run <code>start-dashboard.bat</code> from the repo root.`
  );
}

function renderTags() {
  const tags = new Set(['all']);
  allDesigns.forEach((d) => (d.tags || []).forEach((t) => tags.add(t)));

  tagBarEl.innerHTML = '';
  tags.forEach((tag) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `tag-pill${tag === activeTag ? ' active' : ''}`;
    btn.textContent = tag === 'all' ? 'All' : `#${tag}`;
    btn.addEventListener('click', () => {
      activeTag = tag;
      renderTags();
      renderGallery();
    });
    tagBarEl.appendChild(btn);
  });
}

function matchesFilters(design) {
  const q = searchInput.value.trim().toLowerCase();
  const tagOk = activeTag === 'all' || (design.tags || []).includes(activeTag);
  if (!tagOk) return false;
  if (!q) return true;

  const haystack = [
    design.name,
    design.style,
    design.purpose,
    design.summary,
    design.description,
    ...(design.tags || []),
    ...(design.fonts || []),
  ]
    .join(' ')
    .toLowerCase();
  return haystack.includes(q);
}

async function openPromptModal(design) {
  dialogStyleEl.textContent = `${design.style} — designs/${design.slug}/prompt.md`;
  dialogTitleEl.textContent = design.name;
  promptBodyEl.textContent = 'Loading prompt...';
  currentPromptText = '';
  dialogEl.showModal();

  try {
    const res = await fetch(`../designs/${design.slug}/prompt.md`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    currentPromptText = await res.text();
    promptBodyEl.textContent = currentPromptText;
  } catch {
    const fallbackNote = design.fallbackPrompt || `Could not load designs/${design.slug}/prompt.md.`;
    currentPromptText = fallbackNote;
    promptBodyEl.textContent = fallbackNote;
  }
}

function renderGallery() {
  const filtered = allDesigns.filter(matchesFilters);
  galleryEl.innerHTML = '';

  if (filtered.length === 0) {
    galleryEl.innerHTML = '<p style="color: var(--muted);">No designs match your current search or tag filter.</p>';
    return;
  }

  filtered.forEach((design) => {
    const card = document.createElement('article');
    card.className = 'card';

    const swatchesHtml = (design.colors || [])
      .map(
        (hex) => `
          <button class="swatch-btn" type="button" data-hex="${hex}" title="Copy ${hex}">
            <span class="swatch-dot" style="background:${hex}"></span>
            <span>${hex}</span>
          </button>`
      )
      .join('');

    const tagsHtml = (design.tags || [])
      .map((t) => `<span class="mini-tag">#${t}</span>`)
      .join('');

    card.innerHTML = `
      <div class="preview-frame">
        <iframe src="../designs/${design.slug}/index.html" title="${design.name} preview" loading="lazy" tabindex="-1"></iframe>
        <span class="preview-badge">${design.style}</span>
      </div>
      <div class="card-body">
        <div class="card-head">
          <h2>${design.name}</h2>
          <div class="card-purpose">${design.purpose}</div>
        </div>
        <p class="card-desc">${design.summary || design.description || ''}</p>
        <div class="swatches">${swatchesHtml}</div>
        <div class="card-tags">${tagsHtml}</div>
        <div class="card-actions">
          <a class="btn btn-primary" href="../designs/${design.slug}/index.html" target="_blank" rel="noopener">Open Live ↗</a>
          <button class="btn btn-ghost prompt-trigger" type="button">View Prompt</button>
        </div>
      </div>
    `;

    card.querySelectorAll('.swatch-btn').forEach((btn) => {
      btn.addEventListener('click', () => copyText(btn.dataset.hex, btn.dataset.hex));
    });
    card.querySelector('.prompt-trigger').addEventListener('click', () => openPromptModal(design));

    galleryEl.appendChild(card);
  });
}

searchInput.addEventListener('input', renderGallery);
closeDialogBtn.addEventListener('click', () => dialogEl.close());
copyPromptBtn.addEventListener('click', () => {
  if (currentPromptText) copyText(currentPromptText, 'prompt');
});
dialogEl.addEventListener('click', (e) => {
  if (e.target === dialogEl) dialogEl.close();
});

loadDesigns();
