// EduTrellis brand kit: palette, contact details, emblem and logo lockups.
// Rendered to PNG by render.py; edit BRAND below and re-run to refresh every asset.

const BRAND = {
  name1: 'Edu',
  name2: 'Trellis',
  gap: -0.1, // space between name1 and name2, as a fraction of font-size (one word)
  tagline: 'Learn · Build · Grow',
  phone: '91941 30645',
  web: 'exams.edutrellis.in',
  email: 'support@edutrellis.in',
};

const C = {
  red: '#DC2626', redL: '#F05252', redD: '#B91C1C', redDD: '#7F1D1D',
  ink: '#14141B', ink2: '#23232E', ink3: '#3A3A4A', mute: '#6B6B7B',
  cream: '#FEF2F2', paper: '#FFFAFA', white: '#FFFFFF', line: '#F6D5D5',
  navy: '#1F2C4D', navyL: '#33467A', green: '#3E8E6A', greenD: '#2B6A4E',
  coral: '#F07A5A', sky: '#DCE8F7',
};

const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "'Plus Jakarta Sans', 'Manrope', Arial, sans-serif";

let _uid = 0;
const uid = (p = 'u') => `${p}${++_uid}`;

// Measure rendered text width with the same fonts the SVG uses.
const _ctx = document.createElement('canvas').getContext('2d');
function textW(text, size, family = SANS, weight = 700, spacing = 0) {
  _ctx.font = `${weight} ${size}px ${family}`;
  return _ctx.measureText(text).width + spacing * text.length;
}

// Shared gradients/filters; every scene SVG includes this once.
function defs() {
  return `<defs>
    <linearGradient id="gRed" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${C.redL}"/><stop offset="1" stop-color="${C.redD}"/></linearGradient>
    <linearGradient id="gRedH" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${C.redD}"/><stop offset=".5" stop-color="${C.redL}"/><stop offset="1" stop-color="${C.redD}"/></linearGradient>
    <linearGradient id="gInk" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#22222D"/><stop offset="1" stop-color="#0E0E13"/></linearGradient>
    <radialGradient id="gGlow" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="${C.red}" stop-opacity=".55"/><stop offset="1" stop-color="${C.red}" stop-opacity="0"/></radialGradient>
    <radialGradient id="gGlowW" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <filter id="fShadow" x="-30%" y="-30%" width="160%" height="170%">
      <feDropShadow dx="0" dy="10" stdDeviation="14" flood-color="#1a0808" flood-opacity=".16"/></filter>
    <filter id="fShadowS" x="-30%" y="-30%" width="160%" height="170%">
      <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#1a0808" flood-opacity=".18"/></filter>
    <pattern id="pDots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="3" r="2.4" fill="${C.red}"/></pattern>
    <pattern id="pDotsInk" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="3" r="2.2" fill="${C.ink}" opacity=".18"/></pattern>
    <pattern id="pDotsW" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="3" r="2.2" fill="#fff" opacity=".14"/></pattern>
  </defs>`;
}

// Logo colours, sampled from the official EduTrellis logo artwork.
const LOGO = { red: '#F20707', navy: '#0A1C40', saffron: '#FF7A06', green: '#0A9A2A' };
const LOGO_FONT = SANS;
const SKEW = -12; // italic slant of "Trellis", degrees
const DOTLESS_I = 'ı';

// Monogram "ET" (upright red E, slanted white T) on a navy rounded tile, in a 340x340 box.
// Used for the favicon, app icons and small badges. `light` is accepted for API compatibility.
function emblem(x, y, h, light = false) {
  const s = h / 340;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="0" y="0" width="340" height="340" rx="78" fill="${LOGO.navy}"/>
    ${monogram(170, 252, 236)}
  </g>`;
}
const EMBLEM_W = 1; // width per unit of height

// Letters "E" + slanted "T" centred on cx, sitting on baseline y, at font-size `size`.
function monogram(cx, y, size) {
  const ls = -size * 0.02;
  const wE = textW('E', size, LOGO_FONT, 800, ls), wT = textW('T', size, LOGO_FONT, 800, ls);
  const kern = size * 0.09, x = cx - (wE + wT - kern) / 2;
  return `<text x="${x}" y="${y}" font-family="${LOGO_FONT}" font-weight="800" font-size="${size}" letter-spacing="${ls}" fill="${LOGO.red}">E</text>
    <g transform="translate(${x + wE - kern} ${y}) skewX(${SKEW})"><text x="0" y="0" font-family="${LOGO_FONT}" font-weight="800" font-size="${size}" letter-spacing="${ls}" fill="#FFFFFF">T</text></g>`;
}

// Wordmark "EduTrellis": upright red "Edu", slanted navy "Trellis" whose i carries a red square dot.
// Baseline at y, left edge at x; wordmarkWidth(size) gives the rendered width.
const _ls = (size) => -size * 0.025;
function wordmarkParts(size) {
  const ls = _ls(size);
  const w1 = textW(BRAND.name1, size, LOGO_FONT, 800, ls);
  const gap = size * BRAND.gap;
  const wTrell = textW('Trell', size, LOGO_FONT, 800, ls);
  const wI = textW(DOTLESS_I, size, LOGO_FONT, 800, ls);
  const w2 = textW('Trell' + DOTLESS_I + 's', size, LOGO_FONT, 800, ls);
  return { ls, w1, gap, wTrell, wI, w2, w: w1 + gap + w2 };
}
function wordmarkWidth(size) { return wordmarkParts(size).w; }

// "Trellis" in the slanted navy style, baseline at (x, y).
function trellisWord(x, y, size, light = false) {
  const p = wordmarkParts(size), ink = light ? '#FFFFFF' : LOGO.navy;
  const font = `font-family="${LOGO_FONT}" font-weight="800" font-size="${size}" letter-spacing="${p.ls}"`;
  // The i-dot sits inside the slanted group so it leans with the letters.
  const dot = size * 0.155, dx = p.wTrell + (p.wI + p.ls) / 2 - dot / 2;
  return `<g transform="translate(${x} ${y}) skewX(${SKEW})">
      <text x="0" y="0" ${font} fill="${ink}">Trell${DOTLESS_I}s</text>
      <rect x="${dx}" y="${-size * 0.775}" width="${dot}" height="${dot}" fill="${LOGO.red}"/>
    </g>`;
}

function wordName(x, y, size, light = false) {
  const p = wordmarkParts(size);
  return `<text x="${x}" y="${y}" font-family="${LOGO_FONT}" font-weight="800" font-size="${size}" letter-spacing="${p.ls}" fill="${LOGO.red}">${BRAND.name1}</text>` +
    trellisWord(x + p.w1 + p.gap, y, size, light);
}

// "—— Learn • Build • Grow ——" centred under a wordmark of width w.
function taglineRow(x, y, w, size, light = false, scale = 1) {
  const ink = light ? '#FFFFFF' : LOGO.navy;
  const words = BRAND.tagline.split('·').map(t => t.trim());
  const ts = size * 0.25 * scale, sp = ts * 0.06, dotGap = ts * 0.75, r = ts * 0.15;
  const widths = words.map(t => textW(t, ts, LOGO_FONT, 700, sp));
  const total = widths.reduce((a, b) => a + b, 0) + dotGap * 2 * (words.length - 1);
  let cx = x + (w - total) / 2, out = '';
  words.forEach((t, i) => {
    out += `<text x="${cx}" y="${y}" font-family="${LOGO_FONT}" font-weight="700" font-size="${ts}" letter-spacing="${sp}" fill="${ink}">${t}</text>`;
    cx += widths[i];
    if (i < words.length - 1) {
      out += `<circle cx="${cx + dotGap}" cy="${y - ts * 0.36}" r="${r}" fill="${LOGO.red}"/>`;
      cx += dotGap * 2;
    }
  });
  const gap = ts * 0.9, rule = (w - total) / 2 - gap, rh = ts * 0.13, ry = y - ts * 0.36 - rh / 2;
  if (rule > ts) {
    out += `<rect x="${x}" y="${ry}" width="${rule}" height="${rh}" fill="${LOGO.red}"/>
      <rect x="${x + w - rule}" y="${ry}" width="${rule}" height="${rh}" fill="${LOGO.red}"/>`;
  }
  return out;
}

// `tagScale` enlarges the tagline for small placements such as the navbar.
function wordmark(x, y, size, light = false, tagline = true, tagScale = 1) {
  let out = wordName(x, y, size, light);
  if (tagline) out += taglineRow(x, y + size * (0.36 + 0.06 * (tagScale - 1)), wordmarkWidth(size), size, light, tagScale);
  return out;
}

// Indian flag ribbon: saffron and green swooshes with the Ashoka Chakra, in a 360x130 box.
function flagSwoosh(x, y, w, light = false) {
  const s = w / 360, navy = LOGO.navy;
  let spokes = '';
  for (let i = 0; i < 24; i++) {
    const a = i * Math.PI / 12;
    spokes += `<line x1="0" y1="0" x2="${(26 * Math.cos(a)).toFixed(2)}" y2="${(26 * Math.sin(a)).toFixed(2)}"/>`;
  }
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 108 C40 58 110 38 190 40 C260 42 320 28 360 0 C342 38 296 62 220 66 C140 70 64 66 0 108 Z" fill="${LOGO.saffron}"/>
    <path d="M14 130 C64 96 140 90 214 92 C284 94 336 76 360 44 C350 92 296 116 214 118 C140 120 70 112 14 130 Z" fill="${LOGO.green}"/>
    <circle cx="180" cy="72" r="33" fill="#FFFFFF"/>
    <circle cx="180" cy="72" r="27" fill="none" stroke="${navy}" stroke-width="4.5"/>
    <g transform="translate(180 72)" stroke="${navy}" stroke-width="2">${spokes}</g>
    <circle cx="180" cy="72" r="5.5" fill="${navy}"/>
  </g>`;
}

// "—— MADE IN ——" / flag ribbon / "OWNED BY INDIA", centred on cx from top y. `size` = wordmark size.
function madeInIndia(cx, y, size, light = false) {
  const ink = light ? '#FFFFFF' : LOGO.navy;
  const ms = size * 0.2, msp = ms * 0.14, mw = textW('MADE IN', ms, LOGO_FONT, 700, msp);
  const rule = size * 0.78, gap = size * 0.18, rh = ms * 0.14;
  const my = y + ms * 0.74, ry = my - ms * 0.4;
  const fw = size * 1.2, fy = my + size * 0.02;
  const os = size * 0.27, oy = fy + fw * 130 / 360 + os * 0.95;
  const ow = textW('OWNED BY ', os, LOGO_FONT, 700, os * 0.04), iw = textW('INDIA', os * 1.12, LOGO_FONT, 800, 0);
  const ox = cx - (ow + iw) / 2;
  return `<rect x="${cx - mw / 2 - gap - rule}" y="${ry}" width="${rule}" height="${rh}" fill="${LOGO.red}"/>
    <rect x="${cx + mw / 2 + gap}" y="${ry}" width="${rule}" height="${rh}" fill="${LOGO.red}"/>
    <text x="${cx}" y="${my}" text-anchor="middle" font-family="${LOGO_FONT}" font-weight="700" font-size="${ms}" letter-spacing="${msp}" fill="${ink}">MADE IN</text>
    ${flagSwoosh(cx - fw / 2, fy, fw, light)}
    <text x="${ox}" y="${oy}" font-family="${LOGO_FONT}" font-weight="700" font-size="${os}" letter-spacing="${os * 0.04}" fill="${ink}">OWNED BY <tspan font-weight="800" font-size="${os * 1.12}" letter-spacing="0" fill="${LOGO.red}">INDIA</tspan></text>`;
}

// Horizontal lockup: wordmark with tagline. Height ~ h, top at y.
function logoHorizontal(x, y, h, light = false) {
  const size = h * 0.82;
  return wordmark(x, y + size * 0.74, size, light);
}
function logoHorizontalWidth(h) { return wordmarkWidth(h * 0.82); }

// Compact lockup (tight spaces): monogram tile + "Edu / Trellis" on two lines.
function logoCompact(x, y, h, light = false) {
  const size = h * 0.46, tx = x + h * EMBLEM_W + h * 0.12;
  return emblem(x, y, h, light) +
    `<text x="${tx}" y="${y + h * 0.42}" font-family="${LOGO_FONT}" font-weight="800" font-size="${size}" letter-spacing="${_ls(size)}" fill="${LOGO.red}">${BRAND.name1}</text>` +
    trellisWord(tx, y + h * 0.92, size, light);
}

// Single-line lockup for the navbar: "EduTrellis" only. `size` is the font-size; top at y.
function logoInline(x, y, size, light = false) {
  return wordName(x, y + size * 0.8, size, light);
}

// Full stacked logo, as on the official artwork: wordmark, tagline and the Made in India mark.
// cx is the centre line, y the top, w the wordmark width.
function logoStacked(cx, y, w, light = false, badge = true) {
  const size = w / wordmarkWidth(1), base = y + size * 0.78;
  let out = wordmark(cx - w / 2, base, size, light);
  if (badge) out += madeInIndia(cx, base + size * 0.62, size, light);
  return out;
}

// App icon / favicon: the monogram on a navy tile. `pad` shrinks the letters into the safe zone.
function appIcon(size, pad = 0.2, radius = 0.22) {
  const r = size * radius, k = (1 - pad * 2) / (1 - 0.2 * 2);
  return `<rect width="${size}" height="${size}" rx="${r}" fill="${LOGO.navy}"/>
    <g transform="translate(${size / 2} ${size / 2}) scale(${k}) translate(${-size / 2} ${-size / 2})">
      ${monogram(size / 2, size * 0.72, size * 0.62)}
    </g>`;
}
