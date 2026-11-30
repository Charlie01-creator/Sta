(() => {
  const C = window.SITE, M = window.MENU;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const fmt = n => 'UGX ' + n.toLocaleString('en-US');
  const el = (t, a = {}, ...k) => { const e = document.createElement(t);
    for (const [x, v] of Object.entries(a)) x === 'class' ? e.className = v : e.setAttribute(x, v); e.append(...k); return e; };
  const byId = Object.fromEntries(M.items.map(i => [i.id, i]));
  const state = { cat: 'all', q: '', cart: {} };
  try { state.cart = JSON.parse(localStorage.getItem('sta-cart') || '{}'); } catch (e) {}
  Object.keys(state.cart).forEach(k => { if (!byId[k] || byId[k].available === false || !(state.cart[k] > 0)) delete state.cart[k]; });
  const save = () => { try { localStorage.setItem('sta-cart', JSON.stringify(state.cart)); } catch (e) {} };
  const count = () => Object.values(state.cart).reduce((a, b) => a + b, 0);
  const total = () => Object.entries(state.cart).reduce((s, [id, q]) => s + byId[id].price * q, 0);
  let pillHidden = false;

  /* ---- config -> DOM ---- */
  const waBase = `https://wa.me/${C.whatsapp.number}`;
  const links = { tel: 'tel:' + C.phone.e164, wa: waBase, map: C.maps.listing,
    dir: `https://www.google.com/maps/dir/?api=1&destination=${C.geo.lat},${C.geo.lng}` };
  $$('[data-link]').forEach(a => { a.href = links[a.dataset.link]; if (a.dataset.link !== 'tel') { a.target = '_blank'; a.rel = 'noopener'; } });
  const cfg = { phone: C.phone.display, name: C.name, address: C.address.line + ', ' + C.address.country, landmark: C.address.landmark, hours: C.hours.confirmed && C.hours.display ? C.hours.display : 'Call us to confirm opening hours' };
  $$('[data-cfg]').forEach(n => n.textContent = cfg[n.dataset.cfg]);
  $$('[data-unconfirmed="hours"]').forEach(n => n.hidden = C.hours.confirmed);
  $$('[data-unconfirmed="wa"]').forEach(n => n.hidden = C.whatsapp.confirmed);
  $('#map').src = `https://www.google.com/maps?q=${C.geo.lat},${C.geo.lng}&z=17&output=embed`;
  const soc = Object.entries(C.social || {}), sl = $('#social');
  soc.forEach(([k, u]) => sl.append(el('a', { href: u, rel: 'noopener', target: '_blank' }, k[0].toUpperCase() + k.slice(1))));
  sl.hidden = !soc.length;
  $('#year').textContent = new Date().getFullYear();

  /* ---- images (placeholders until src is set) ---- */
  const fill = fig => { const d = C.images[fig.dataset.img]; if (!d) return;
    if (d.src) { fig.classList.remove('ph'); fig.removeAttribute('role'); fig.removeAttribute('aria-label');
      fig.replaceChildren(el('img', { src: d.src, alt: d.alt, loading: fig.dataset.eager ? 'eager' : 'lazy', decoding: 'async' }));
      if (fig.parentElement.id === 'gal') { fig.tabIndex = 0; fig.setAttribute('role', 'button'); fig.setAttribute('aria-label', 'View larger: ' + d.alt); } }
    else { fig.setAttribute('role', 'img'); fig.setAttribute('aria-label', 'Placeholder: ' + d.label);
      fig.replaceChildren(el('span', {}, 'Photo to supply: ' + d.label, ...(fig.dataset.spec ? [el('small', {}, fig.dataset.spec)] : []))); } };
  const gal = $('#gal');
  for (let i = 1; i <= 7; i++) gal.append(el('figure', { class: 'ph g' + i, 'data-img': 'g' + i, 'data-spec': i === 1 ? '16:10 landscape' : 'any ratio, 1600 px wide' }));
  $$('[data-img]').forEach(fill);
  const lb = $('#lb');
  const openLb = img => { $('img', lb).src = img.src; $('img', lb).alt = img.alt; lb.showModal(); };
  gal.addEventListener('click', e => { const img = e.target.closest('img'); if (img) openLb(img); });
  gal.addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const f = e.target.closest('figure'), img = f && $('img', f); if (img) { e.preventDefault(); openLb(img); } });
  lb.addEventListener('click', e => { if (e.target === lb || e.target.tagName === 'IMG') lb.close(); });

  /* ---- menu ---- */
  $('#sample').hidden = !M.isSample;
  const chips = $('#chips');
  [{ id: 'all', name: 'All' }, ...M.categories].forEach(c => chips.append(el('button', { type: 'button', class: 'chip', 'data-cat': c.id, 'aria-pressed': String(c.id === 'all') }, c.name)));
  chips.addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; state.cat = b.dataset.cat;
    $$('.chip').forEach(x => x.setAttribute('aria-pressed', String(x === b))); renderMenu(); });
  $('#q').addEventListener('input', e => { state.q = e.target.value.trim().toLowerCase(); renderMenu(); });

  function controls(id) {
    const q = state.cart[id] || 0, w = el('div', { class: 'ctl' }), n = byId[id].name;
    if (!q) { w.append(el('button', { type: 'button', class: 'btn btn-s', 'data-main': '', 'data-act': 'inc', 'data-id': id, 'aria-label': 'Add ' + n + ' to order' }, 'Add')); return w; }
    w.append(el('button', { type: 'button', class: 'qb', 'data-act': 'dec', 'data-id': id, 'aria-label': 'Remove one ' + n }, '−'),
      el('output', {}, String(q)),
      el('button', { type: 'button', class: 'qb', 'data-main': '', 'data-act': 'inc', 'data-id': id, 'aria-label': 'Add one more ' + n }, '+'));
    return w;
  }
  function renderMenu() {
    const rows = M.items.filter(i => (state.cat === 'all' || i.cat === state.cat) && (!state.q || (i.name + ' ' + i.desc).toLowerCase().includes(state.q)));
    $('#items').replaceChildren(...rows.map(i => { const r = el('li', { class: 'it' + (i.available === false ? ' off' : ''), 'data-row': i.id });
      r.append(i.image ? el('img', { class: 'ith', src: i.image, alt: i.name, loading: 'lazy' }) : el('figure', { class: 'ph ith', role: 'img', 'aria-label': 'Placeholder photo: ' + i.name }, el('span', {}, 'Photo to supply: ' + i.name)));
      r.append(el('h3', {}, i.name), el('span', { class: 'pr' }, el('small', {}, 'UGX'), i.price.toLocaleString('en-US')), el('p', {}, i.desc));
      r.append(i.available === false ? el('span', { class: 'sold' }, 'Unavailable today') : controls(i.id)); return r; }));
    $('#none').hidden = rows.length > 0;
  }
  function setQty(id, q, from) {
    q = Math.max(0, Math.min(50, q)); q ? state.cart[id] = q : delete state.cart[id]; save();
    const row = $(`[data-row="${id}"]`);
    if (row) { const n = controls(id); $('.ctl', row).replaceWith(n); if (from === 'menu') $('[data-main]', n).focus(); }
    renderCart(from === 'cart' ? id : null);
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b) return;
    const id = b.dataset.id, a = b.dataset.act, cur = state.cart[id] || 0, from = b.closest('#cart') ? 'cart' : 'menu';
    setQty(id, a === 'inc' ? cur + 1 : a === 'dec' ? cur - 1 : 0, from); });

  /* ---- cart ---- */
  function renderCart(focusId) {
    const n = count(), box = $('#lines');
    $$('.cnt').forEach(c => { c.textContent = n; c.hidden = !n; });
    $('#pill').hidden = !n || pillHidden; $('#pill b').textContent = fmt(total());
    if (!n) box.replaceChildren(el('p', { class: 'empty' }, 'Your order is empty. Add items from the menu above.'));
    else box.replaceChildren(...Object.entries(state.cart).map(([id, q]) => { const i = byId[id];
      return el('div', { class: 'ln' }, el('div', {}, el('strong', {}, i.name), el('small', {}, q + ' × ' + fmt(i.price))),
        el('div', { class: 'ctl' }, el('button', { type: 'button', class: 'qb', 'data-act': 'dec', 'data-id': id, 'aria-label': 'Remove one ' + i.name }, '−'),
          el('output', {}, String(q)), el('button', { type: 'button', class: 'qb', 'data-act': 'inc', 'data-id': id, 'aria-label': 'Add one more ' + i.name }, '+')),
        el('span', { class: 'sub' }, fmt(i.price * q)),
        el('button', { type: 'button', class: 'rm', 'data-act': 'del', 'data-id': id, 'aria-label': 'Remove ' + i.name + ' from order' }, 'Remove')); }));
    $('#total').textContent = fmt(total()); $('#send').disabled = !n;
    if (focusId) { const t = $(`#cart [data-act="inc"][data-id="${focusId}"]`) || $('#cname'); t && t.focus(); }
  }
  function buildMsg(name, notes) {
    const L = [`*${C.name}*: new order request`, `Customer: ${name}`, ''];
    Object.entries(state.cart).forEach(([id, q]) => L.push(`• ${q} × ${byId[id].name} @ ${fmt(byId[id].price)} = ${fmt(byId[id].price * q)}`));
    L.push('', `*Total: ${fmt(total())}*`); if (notes) L.push(`Notes: ${notes}`);
    L.push('', 'Sent from the website. Please confirm availability and the total.'); return L.join('\n');
  }
  $('#cart').addEventListener('submit', e => { e.preventDefault(); const nm = $('#cname').value.trim(), err = $('#err');
    if (!count()) { err.textContent = 'Add at least one item first.'; return; }
    if (!nm) { err.textContent = 'Enter your name so the restaurant knows who the order is for.'; $('#cname').focus(); return; }
    err.textContent = ''; window.open(`${waBase}?text=${encodeURIComponent(buildMsg(nm, $('#cnotes').value.trim()))}`, '_blank', 'noopener'); });
  window.StaDrip = { buildMsg, setQty, state, total, fmt };

  /* ---- nav ---- */
  const nav = $('#nav'), burger = $('#burger');
  const closeNav = () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); };
  burger.addEventListener('click', () => burger.setAttribute('aria-expanded', String(nav.classList.toggle('open'))));
  $$('#nav a').forEach(a => a.addEventListener('click', closeNav));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { closeNav(); burger.focus(); } });
  const hd = $('.top'), solid = () => hd.classList.toggle('solid', scrollY > 40); solid(); addEventListener('scroll', solid, { passive: true });
  const navLinks = $$('#nav a[href^="#"]');
  const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) navLinks.forEach(a =>
    a.getAttribute('href') === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => spy.observe(s));
  new IntersectionObserver(es => { pillHidden = es[0].isIntersecting; $('#pill').hidden = !count() || pillHidden; }).observe($('#order'));
  renderMenu(); renderCart();
})();
