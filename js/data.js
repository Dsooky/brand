// ============================================================
//  BRAND CONTENT — edit this file to change what the site shows.
//  Each page = { id, t (title), i (sidebar icon), lead, s: [[section title, html], ...] }
//  Section titles show up in the sidebar under the open page.
// ============================================================

const BRAND = {
  name: 'Orbit',
  blue: '#2f5bff',
  ink: '#111214',
  contact: 'brand@orbit.example',
};

// Logo symbol and wordmark (replace with your real SVG logo)
const mark = (c = BRAND.blue, f = '#fff', size = 64) =>
  `<svg viewBox="0 0 32 32" width="${size}" height="${size}"><rect width="32" height="32" rx="9" fill="${c}"/><circle cx="16" cy="16" r="7" fill="none" stroke="${f}" stroke-width="3"/><circle cx="16" cy="16" r="2.2" fill="${f}"/></svg>`;
const word = c => {
  const light = c === '#fff';
  return `<span style="display:flex;align-items:center;gap:12px;font-weight:700;font-size:28px;color:${c}">${mark(light ? '#fff' : BRAND.blue, light ? BRAND.ink : '#fff', 44)}${BRAND.name}</span>`;
};

// Colors: [name, hex, usage]
const COLORS = {
  Primary: [['Orbit blue', '#2f5bff', 'Buttons, links, key actions'], ['Ink', '#111214', 'Text, dark surfaces'], ['Paper', '#ffffff', 'Backgrounds']],
  Secondary: [['Sky', '#8fb1ff', 'Highlights'], ['Mist', '#f6f6f4', 'Panels'], ['Stone', '#6b6d72', 'Secondary text']],
  Status: [['Success', '#0a8f4d', ''], ['Warning', '#f2a900', ''], ['Error', '#d93025', '']],
};
const swatch = ([n, h, u]) =>
  `<button class="sw" data-copy="${h}"><i style="background:${h}"></i><div><b>${n}</b><span>${u || 'Status'}</span><br><span class="chip">${h.toUpperCase()}</span></div></button>`;

// Download files: [name, details, link] — add a link to make the button work
const FILES = [
  ['Logo pack', 'SVG, PNG, PDF · 2.4 MB', ''],
  ['Symbol pack', 'SVG, PNG · 800 KB', ''],
  ['Icon set', 'SVG · 120 KB', ''],
  ['Color palette', 'ASE, JSON · 4 KB', ''],
  ['Brand guidelines', 'PDF · 6 MB', ''],
];
const KIT_LINK = ''; // link for the "Download kit" button (e.g. assets/brand-kit.zip)

const dlBtn = (link, label) => link
  ? `<a class="btn" href="${link}" download>${label}</a>`
  : `<button class="btn" data-soon>${label}</button>`;

const PAGES = [
  { id: 'overview', t: 'Overview', i: 'home', lead: `Everything you need to use the ${BRAND.name} brand the right way, in one place.`, s: [
    ['About the brand', `<p>${BRAND.name} helps teams keep work moving. The brand is calm, clear and friendly: lots of white space, one strong blue and simple shapes.</p>`],
    ['How to use this site', '<div class="grid">' + [['Brand kit', 'brand-kit'], ['Typeface', 'typeface'], ['Colors', 'colors'], ['Icons', 'icons']].map(([n, id]) => `<a class="card" href="#${id}"><b>${n}</b><div class="cap">Open page →</div></a>`).join('') + '</div>'],
    ['Contact', `<p>Questions about the brand? Write to the design team at ${BRAND.contact}.</p>`],
  ]},

  { id: 'brand-kit', t: 'Brand kit', i: 'kit', lead: 'Logo versions, spacing rules and the right way to place the mark.', s: [
    ['Logo', '<div class="grid">'
      + `<div><div class="box lt">${word(BRAND.ink)}</div><div class="cap">Primary · on light</div></div>`
      + `<div><div class="box dk">${word('#fff')}</div><div class="cap">Reversed · on dark</div></div>`
      + `<div><div class="box ac">${word('#fff')}</div><div class="cap">On brand blue</div></div></div>`],
    ['Symbol', '<div class="grid">'
      + `<div><div class="box lt">${mark()}</div><div class="cap">App icon, favicon, avatar</div></div>`
      + `<div><div class="box dk">${mark('#fff', BRAND.ink)}</div><div class="cap">Mono version</div></div></div>`],
    ['Clear space', `<div class="box lt" style="aspect-ratio:auto;padding:40px"><div style="outline:1px dashed var(--acc);outline-offset:24px">${word(BRAND.ink)}</div></div><p class="cap">Keep space equal to the symbol's inner circle on every side. Minimum width: 24px digital, 10mm print.</p>`],
    ["Do and don't", '<div class="do">'
      + '<div class="card"><h3><span class="chip ok">Do</span></h3><ul><li>Use the files from Downloads</li><li>Place on plain backgrounds</li><li>Keep the clear space</li></ul></div>'
      + `<div class="card"><h3><span class="chip bad">Don't</span></h3><ul><li>Stretch or rotate the logo</li><li>Change its colors</li><li>Add shadows or effects</li></ul></div></div>`],
  ]},

  { id: 'typeface', t: 'Typeface', i: 'type', lead: 'Google Sans Flex is our one typeface for screen and print.', s: [
    ['Specimen', '<div class="card"><div class="spec">Aa Bb 123</div><p class="cap">Google Sans Flex · variable · weights 300 to 800 · free on Google Fonts</p></div>'],
    ['Weights', [300, 400, 500, 600, 700, 800].map(w => `<div class="row"><small>${w}</small><span style="font-weight:${w};font-size:24px">The quick brown fox jumps</span></div>`).join('')],
    ['Type scale', [['Display', 52, 700], ['Heading 1', 36, 700], ['Heading 2', 24, 600], ['Body', 16, 400], ['Caption', 13, 400]].map(([n, s, w]) => `<div class="row"><small>${n} · ${s}px</small><span style="font-size:${s}px;font-weight:${w};line-height:1.1">Keep work moving</span></div>`).join('')],
    ['Get the font', '<button class="btn" data-copy="https://fonts.google.com/specimen/Google+Sans+Flex">Copy Google Fonts link</button>'],
  ]},

  { id: 'colors', t: 'Colors', i: 'color', lead: 'Click any color to copy its HEX code.', s: [
    ...Object.entries(COLORS).map(([k, v]) => [k + ' colors', '<div class="grid">' + v.map(swatch).join('') + '</div>']),
    ['Color ratio', '<div class="ratio"><i style="flex:60;background:#fff"></i><i style="flex:25;background:#111214"></i><i style="flex:10;background:#2f5bff"></i><i style="flex:5;background:#8fb1ff"></i></div><p class="cap">60% paper · 25% ink · 10% blue · 5% sky</p>'],
  ]},

  { id: 'icons', t: 'Icons', i: 'icon', lead: 'Simple line icons, 24px grid, 2px stroke, round ends. Click to copy the SVG.', s: [
    ['Icon set', '<div class="icons">' + Object.keys(ICONS).map(k => `<button class="ic" data-icon="${k}">${svg(k)}${k}</button>`).join('') + '</div>'],
    ['Rules', '<ul><li>Use 24px size, 2px stroke</li><li>Color: ink or brand blue only</li><li>Pair with a text label when possible</li></ul>'],
  ]},

  { id: 'imagery', t: 'Imagery', i: 'image', lead: 'Photo and illustration style.', s: [
    ['Photography', '<div class="grid">' + ['Real people at work', 'Natural light', 'Calm, uncluttered spaces'].map(c => `<div><div class="box">${svg('image', 1.5).replace('<svg', '<svg width="40" height="40"')}</div><div class="cap">${c}</div></div>`).join('') + '</div>'],
    ['Illustration', '<p>Flat shapes, brand colors only, round corners. No gradients or 3D.</p>'],
  ]},

  { id: 'voice', t: 'Voice & tone', i: 'voice', lead: `How ${BRAND.name} sounds when it writes.`, s: [
    ['Our voice', '<div class="grid">' + [['Clear', 'Short words, short sentences.'], ['Friendly', 'Talk like a helpful teammate.'], ['Calm', 'No hype, no shouting.']].map(([a, b]) => `<div class="card"><b>${a}</b><div class="cap">${b}</div></div>`).join('') + '</div>'],
    ['Examples', '<div class="do"><div class="card"><h3><span class="chip ok">Say</span></h3><p>Your file is saved.</p></div><div class="card"><h3><span class="chip bad">Avoid</span></h3><p>Success!!! Your amazing file has been saved!</p></div></div>'],
  ]},

  { id: 'downloads', t: 'Downloads', i: 'down', lead: 'All brand files in one place.', s: [
    ['Files', FILES.map(([a, b, link]) => `<div class="dl"><div class="fi">${svg('down')}</div><div><b>${a}</b><br><span>${b}</span></div>${dlBtn(link, 'Download')}</div>`).join('')],
  ]},
];
