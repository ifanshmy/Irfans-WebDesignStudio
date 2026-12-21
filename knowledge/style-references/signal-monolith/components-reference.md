# Interactive Shader & Physics Reference Archive — Signal Monolith

Exact reference configurations and React/WebGL2/CSS implementations provided for future Next.js / React builds.

---

## 1. `GradientASCII` (Hero Horizon ASCII Field)

```jsx
import GradientASCII from './GradientASCII';

<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <GradientASCII
    colors={["#1e3fd8","#f6f8ff","#a5d8ff","#38bdf8"]}
    shape="horizon"
    characters=" =+xX0S8#@"
    cellSize={18}
    density={0.8}
    glyphOpacity={0.85}
    glow={0.2}
    depthOfField={0}
    flicker={0.2}
    softness={0.5}
    scale={1}
    flow={0.5}
    speed={1}
    gradientOpacity={0.9}
    grain={0.08}
    variation={0}
    mouseInteraction
    scrambleRadius={0.1}
    clickEffect="wave"
    intro
    lightMode={false}
  />
</div>
```

---

## 2. `SignalOrb` (WebGL2 Volumetric State Sphere)

```jsx
'use client';
import { useEffect, useRef } from 'react';
import './SignalOrb.css';

const rates = { idle: 0.065, listening: 0.44, thinking: 0.82, speaking: 0.94 };

const FRAGMENT = `#version 300 es
precision highp float;
uniform float time;
uniform vec2 resolution;
uniform vec3 tint;
uniform vec3 light;
uniform vec2 cursor;
uniform vec4 motion;
uniform float intensity;
out vec4 color;

float grain(vec2 p) {
  vec3 q = fract(p.xyx * vec3(0.1031, 0.103, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(grain(i), grain(i + vec2(1, 0)), f.x),
             mix(grain(i + vec2(0, 1)), grain(i + 1.0), f.x), f.y) - 0.5;
}

float haze(vec2 p) {
  mat2 m = mat2(1.69, 1.27, -1.27, 1.69);
  return noise(p) + 0.48 * noise(m*p) + 0.24 * noise(m*m*p) + 0.12 * noise(m*m*m*p);
}

float speechRipple(float a, float t, float energy) {
  float roll = sin(2.0*a + t*3.1 + 0.6*sin(2.4*t));
  float swell = sin(3.0*a - t*3.9 + 1.2*sin(1.9*t));
  float ripple = sin(5.0*a + t*5.8 + roll) + 0.5*sin(7.0*a - t*4.4 + swell);
  return (0.51 + 0.49*energy) * (0.038*roll + 0.045*swell + 0.019*ripple);
}

void main() {
  vec2 uv = gl_FragCoord.xy / resolution.x * 2.0 - 1.0;
  float t = time;
  float energy = motion.x, listen = motion.y, wave = motion.z, speak = motion.w;
  float small = 1.0 - smoothstep(36.0, 124.0, resolution.y);
  float radius = 0.84 + 0.024*listen + 0.006*sin(t*2.0) + energy*0.076 - 0.018*speak;
  float ripple = speechRipple(atan(uv.y, uv.x + 0.00001), t, energy);
  ripple *= speak * smoothstep(0.0, 0.68, length(uv));
  float peak = max(0.0, radius + ripple - 0.92);
  radius += ripple - peak * peak / (peak + 0.07);

  vec2 p = uv / radius;
  float phase = (5.1 - small*0.4)*p.x - 3.2*t + 0.34*sin(p.x*2.4 + t*1.6) - cursor.x*0.7;
  float crest = sin(phase);
  float swell = 0.5 + 0.5*sin(2.2*t);
  p /= vec2(1.0 + wave*0.032, 1.0 - wave*0.059);
  p.y -= wave * (0.03 + 0.019*swell) * crest;
  float d = length(p) - 1.0;
  float aa = max(1.0/resolution.x, 0.5*fwidth(d));
  float coverage = 1.0 - smoothstep(-aa, aa, d);
  if (coverage <= 0.0) { color = vec4(0.0); return; }

  vec3 mist = mix(light, vec3(1.0), 0.65);
  vec3 deep = tint * vec3(0.17, 0.14, 0.28);
  float z = sqrt(max(0.0, 1.0 - dot(p, p)));
  float arc = 1.0 - z;
  vec2 q = p - cursor * vec2(0.12, 0.16) * z;
  q *= 1.0 + 0.80*arc;
  float angle = (0.18 + 0.24*sin(0.82*t) + (0.56 + speak*0.32)*z) * (1.0 - 0.63*wave);
  q = mat2(cos(angle), sin(angle), -sin(angle), cos(angle)) * q;
  float band = (0.23 + 0.094*swell) * sin(phase + 2.1*arc);
  q.y -= 0.54*arc;
  q.y += mix(0.24*sin(q.x*3.6 - t*1.3), -0.46*band, wave) - energy*0.22 + ripple*0.85;

  vec2 drift = vec2(haze(q*1.45 - vec2(t*0.42, 0.7)), haze(q*1.15 + vec2(2.0, t*0.36)));
  vec2 flow = q + 0.62*drift;
  float vapor = haze(flow*1.7 - vec2(0.31*t, 0.0));
  float wisps = haze(flow*vec2(2.6, 6.4) + vapor*0.78 - t*0.16);
  float h = q.y - 0.54*wave*band + (0.44*drift.y + 0.36*vapor + (1.0-small)*0.092*wisps)*(1.0 - 0.30*wave);

  float shade = 0.26*vapor + 0.35*drift.x - 0.18*drift.y;
  float offset = p.x + 0.27 + shade;
  float beam = exp(-1.85*offset*offset);
  float cloud = h + 0.072*wisps*(1.0-small) + 0.10*drift.y;
  float height = p.y + 0.61*drift.y + 0.15*vapor;
  vec3 air = mix(tint, light, 0.49 + 0.41*beam);
  vec3 sky = mix(air, tint*0.54, smoothstep(0.06, 1.57, height)*(0.77 + 0.23*wave));
  float density = smoothstep(-0.15, 0.28 + 0.06*wave, cloud);
  float scatter = smoothstep(-0.41, 0.16, h)*(1.0 - smoothstep(0.12, 0.68, cloud));
  sky = mix(sky, mist, (0.22 + 0.69*beam - 0.08*wave + 0.09*small)*scatter);

  float wake = p.y + 0.25 - 0.23*sin(phase + 0.84 + 2.3*arc) + 0.26*vapor;
  float fold = mix(h + 0.34 + 0.37*drift.x - 0.14*flow.x, wake, 0.55*wave);
  float front = smoothstep(-0.32, 0.13, fold);
  vec3 base = mix(deep, tint*0.94, smoothstep(-0.95, 0.0, h - shade));
  base = mix(base, light, 0.52*front*smoothstep(-0.45, 0.21, h + shade + 0.16));
  vec3 col = mix(base, sky, density);
  col = mix(col, deep, 0.44*(1.0-front));
  float layer = 1.0 - smoothstep(0.0, 0.21, abs(fold + 0.07*vapor));
  col = mix(col, light, layer*(0.035 + 0.20*beam));

  vec3 keyDir = normalize(vec3(-0.50, 0.58, 0.64) + vec3(cursor*0.14, 0.0));
  float key = dot(vec3(p, z), keyDir);
  float fill = smoothstep(-0.12, 0.98, dot(p, vec2(0.76, -0.65)));
  float rim = arc*arc;
  float diffuse = smoothstep(-0.18, 0.88, key + 0.10*shade);
  col *= 0.23 + 0.85*diffuse;
  col = mix(col, mist, 0.18*smoothstep(0.62, 1.0, key + 0.11*shade));
  col += tint * fill * (0.17 + 0.65*arc);
  col = mix(col, light, rim*(0.2 + 0.46*fill + 0.52*smoothstep(-0.31, 0.65, key)));
  col = pow(max(col, vec3(0.001)), vec3(1.0 / max(0.01, intensity)));
  col += (grain(gl_FragCoord.xy) - 0.5) * 0.068 * (1.0-small);
  color = vec4(clamp(col, 0.0, 1.0) * coverage, coverage);
}`;

const VERTEX = `#version 300 es
void main(){
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;
```

Default palette props: `color="#2852f5"`, `highlight="#7ec9ff"`, `size={204}`, `state="thinking"`.
Fallback CSS: `radial-gradient(closest-side, var(--so-high) 13%, var(--so-low) 84%, transparent 85%)`.

---

## 3. `RefineFrame` (WebGL2 Progressive Mipmap Image Reveal)

Stage config:
- `queued`: blur 24, sat 0.6, scale 1.04, opacity 0.55, target `0`
- `generating`: blur 12, sat 0.8, scale 1.02, opacity 0.85, target `0.47`
- `refining`: blur 6, sat 0.92, scale 1.01, opacity 0.95, target `0.75`
- `complete`: blur 0, sat 1, scale 1, opacity 1, target `1` (GL context disposed immediately)
- `error`: blur 2, sat 0.5, scale 1, opacity 0.28, target `0`

```glsl
#version 300 es
precision highp float;
uniform sampler2D photo;
uniform vec2 size;
uniform vec2 crop;
uniform float time;
uniform float progress;
uniform float sweep;
out vec4 outColor;

float hash(vec2 p) {
  vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1,0)), f.x),
             mix(hash(i + vec2(0,1)), hash(i + 1.0), f.x), f.y);
}

float cloud(vec2 p) {
  mat2 m = mat2(1.64,1.18,-1.18,1.64);
  float a = noise(p);
  p = m * p + 7.3;
  a += 0.48 * noise(p);
  return a + 0.23 * noise(m * p);
}

vec3 sampleImage(vec2 uv, float level) {
  return textureLod(photo, (uv - 0.5) * crop + 0.5, level).rgb;
}

void main() {
  vec2 uv = gl_FragCoord.xy / size;
  uv.y = 1.0 - uv.y;
  vec2 p = (uv - 0.5) * size / min(size.x, size.y);
  float t = time * 0.32;
  vec2 bend = vec2(cloud(p * 2.1 + vec2(t, -0.5 * t)), cloud(p * 1.9 - t + 5.0)) - 0.85;
  vec2 flow = p + bend * 0.22;
  float mist = cloud(flow * 3.1 + vec2(0.3 * t, t)) - 0.85;
  float silk = cloud(flow * 5.6 + mist * 0.55 - vec2(t, 0.0)) - 0.85;
  float wave = dot(uv - 0.5, vec2(0.38, -0.66));
  wave += 0.10 * sin(p.x * 5.1 + t * 1.6) + 0.23 * mist + 0.064 * silk;
  float drift = wave - (progress - 0.67) * 1.74;
  float veil = smoothstep(-0.3, 0.28, drift);
  float unresolved = 1.0 - smoothstep(0.75, 1.0, progress);
  float remaining = mix(1.0 - smoothstep(0.18, 1.0, progress), veil, sweep);
  remaining = (0.22 + 0.78 * remaining) * unresolved;

  vec2 offset = (bend + silk * 0.22) * 0.32 * remaining;
  vec2 pixels = vec2(textureSize(photo, 0)) * crop;
  float blur = max(0.0, log2(min(pixels.x, pixels.y) / 12.0));
  vec3 fog = sampleImage(clamp(uv + offset, 0.0, 1.0), blur + mist);
  float detail = max(0.0, blur - 1.9) * unresolved;
  vec3 sharp = sampleImage(uv, detail + 1.4 * remaining);
  vec3 ink = pow(fog, vec3(1.55)) * (0.72 + mist * 0.4) + 0.02;
  vec2 eddy = vec2(sin(flow.x * 4.7 - 2.1 * t + mist * 2.7), cos(flow.y * 3.8 + t));
  vec3 tint = sampleImage(clamp(uv * 0.6 + 0.2 + eddy * 0.2, 0.0, 1.0), blur);
  tint = mix(tint, fog, 0.4);
  tint /= max(0.18, max(tint.r, max(tint.g, tint.b)));
  float swirl = 0.5 + 0.5 * cos(15.0 * flow.y + 4.0 * silk + 3.0 * t);
  ink += tint * (0.065 + 0.2 * swirl * swirl) * (0.9 + mist);
  vec3 base = mix(sharp, ink, remaining);

  vec2 field = (p + bend * 0.055) * 55.0;
  vec2 id = floor(field);
  float seed = hash(id);
  vec2 point = fract(field) - 0.5 + 0.64 * (vec2(seed, hash(id + 7.1)) - 0.5);
  float star = max(0.0, 1.0 - length(point) * 6.5);
  float blink = pow(max(0.0, 0.5 + 0.5 * sin(seed * 62.0 + 2.8 * time)), 3.0);
  base += (tint + 0.5) * star * blink * 0.54 * remaining;
  base += (hash(gl_FragCoord.xy) - 0.5) * (0.048 * remaining + 0.025 * unresolved);
  outColor = vec4(base, 1.0);
}
```

---

## 4. `SlingButton` (Hyperbolic Rubberband Slingshot Dispatch)

Key physics constants & equations:
- `GAP = 4`, `SLOP = { fine: 4, coarse: 8 }`, `FINGER_MAX = 3000`, `HAND_MAX = 6000`, `CANCEL = 0.5`, `POWER_CAP = 1.5`, `DOT_MS = 300`, `EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)'`.
- Hyperbolic pull clamp: `d = (R * raw) / (R + raw)` where `R = maxPull` (default `160`), arm threshold `ARM = Math.min(armAt, 0.8 * R)` (default `armAt = 48`).
- Tangent band path from well radius `wellR = size / 2 + GAP + strokeWidth` to pad radius `padR = size / 2 - strokeWidth / 2`: `b = Math.acos(clamp((wellR - padR) / dist, -1, 1))`, tangent lines at `a + b` and `a - b`.
- Launch particle burst: `14` dots fanned in `60°` cone opposite the pull vector via Web Animations API.
- Keyboard accessible: `Enter` sends directly, `Escape` cancels an active pull.

---

## 5. `GhostFibers` (Dotted Twisted Fiber Field — Optional Spectral Preset)

```jsx
import GhostFibers from './GhostFibers';

<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <GhostFibers
    glowColor="#8b5cf6"
    layers={3}
    twist={1.2}
    threads={72}
    fiberStyle="dots"
    depthOfField={0.85}
    hoverEffect="focus"
    intro
    mouseInteraction
    lineColor="#dfd1fc"
    secondaryColor="#6f4ac5"
    gradient="depth"
    waves={1}
    volume={0.7}
    spread={1}
    scale={1}
    rotation={18}
    perspective={0.65}
    density={1}
    thickness={1}
    tips={0}
    foldGlow={1}
    speed={0.5}
    flow={0.4}
    rollSpeed={0.15}
    focusDepth={0}
    particles={0.5}
    sparkle={0.5}
    glow={0.8}
    brightness={1}
    vignette={0.3}
    grain={0.06}
    mouseStrength={1}
    pulseOnClick
    lightMode={false}
  />
</div>
```

> **Studio Rule**: In `signal-monolith`, render dotted fibers in monochrome ice + cobalt (`#F6F8FF` / `#38BDF8` / `#1E3FD8`). Reserve the violet triplet (`#DFD1FC`, `#8B5CF6`, `#6F4AC5`) strictly for dedicated opt-in dark-lab experiments so it never turns into generic purple-blue AI gradients.
