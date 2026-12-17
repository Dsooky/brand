// Site logic: sidebar, search, page routing, copy, dark mode.
{
  // Give every section an id like "colors-primary-colors"
  PAGES.forEach(p => p.s = p.s.map(([t, h]) => ({ t, h, id: p.id + '-' + t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '') })));

  const $ = s => document.querySelector(s);
  const nav = $('#nav'), page = $('#page'), q = $('#q'), root = document.documentElement;
  let cur = 'overview', spy = null;

  // ----- Sidebar -----
  function drawNav() {
    const f = q.value.trim().toLowerCase();
    const html = PAGES.map(p => {
      const hit = !f || p.t.toLowerCase().includes(f);
      const subs = p.s.filter(s => !f || hit || s.t.toLowerCase().includes(f) || s.h.toLowerCase().includes(f));
      if (f && !hit && !subs.length) return '';
      const open = p.id === cur || f;
      return `<a href="#${p.id}" class="${p.id === cur ? 'on' : ''}">${svg(p.i)}${p.t}</a>`
        + (open ? `<ul>${subs.map(s => `<li><a href="#${s.id}" data-s="${s.id}">${s.t}</a></li>`).join('')}</ul>` : '');
    }).join('');
    nav.innerHTML = html || '<div class="none">No results</div>';
  }

  // ----- Pages -----
  function show(id) {
    const p = PAGES.find(x => x.id === id) || PAGES.find(x => x.s.some(s => s.id === id)) || PAGES[0];
    const sec = p.id !== id ? id : null;
    if (p.id !== cur || !page.innerHTML) {
      cur = p.id;
      page.innerHTML = `<div class="bar"><div class="crumb">Brand hub / <b>${p.t}</b></div>${KIT_LINK ? `<a class="btn pri" href="${KIT_LINK}" download>${svg('down')}Download kit</a>` : `<button class="btn pri" data-soon>${svg('down')}Download kit</button>`}</div>`
        + `<h1>${p.t}</h1><p class="lead">${p.lead}</p>`
        + p.s.map(s => `<section id="${s.id}"><h2>${s.t}</h2>${s.h}</section>`).join('')
        + '<p class="note">Sample brand content. Edit js/data.js to add your own.</p>';
      document.title = p.t + ' · Brand hub';
      drawNav(); watch();
    }
    if (sec) document.getElementById(sec)?.scrollIntoView(); else scrollTo(0, 0);
    document.body.classList.remove('open');
  }

  // Highlight the section you are reading
  function watch() {
    spy?.disconnect();
    spy = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) nav.querySelectorAll('[data-s]').forEach(a => a.classList.toggle('on', a.dataset.s === e.target.id));
    }), { rootMargin: '0px 0px -70% 0px' });
    page.querySelectorAll('section').forEach(s => spy.observe(s));
  }

  // ----- Copy + toast -----
  const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(t._); t._ = setTimeout(() => t.classList.remove('show'), 1400); };
  const copy = async (v, m) => { try { await navigator.clipboard.writeText(v); toast(m); } catch { toast('Copy blocked: ' + v.slice(0, 40)); } };

  // ----- Dark mode -----
  const dark = matchMedia('(prefers-color-scheme: dark)');
  const mode = () => root.dataset.theme || (dark.matches ? 'dark' : 'light');
  const syncMode = () => { root.dataset.mode = mode(); };
  function toggleTheme() {
    const next = mode() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch {}
    syncMode();
  }
  dark.addEventListener('change', syncMode);
  new MutationObserver(syncMode).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  syncMode();

  // ----- Events -----
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-copy]'), ic = e.target.closest('[data-icon]');
    if (c) copy(c.dataset.copy, 'Copied ' + c.dataset.copy.slice(0, 40));
    if (ic) copy(svg(ic.dataset.icon), 'Copied ' + ic.dataset.icon + ' icon');
    if (e.target.closest('[data-soon]')) toast('Files will be added later');
    if (e.target.closest('.theme')) toggleTheme();
  });
  q.addEventListener('input', drawNav);
  addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); q.focus(); } });
  $('#mb').addEventListener('click', () => document.body.classList.toggle('open'));
  addEventListener('hashchange', () => show(location.hash.slice(1)));
  show(location.hash.slice(1) || 'overview');
}
