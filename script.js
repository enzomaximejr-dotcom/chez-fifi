/* ===== CHEZ FIFI · config, catalogue, cart, forms ===== */

/* ---------- 1. BUSINESS SETTINGS (edit here) ---------- */
const CONFIG = {
  whatsapp: '250788593313',                 // digits only, country code first
  email: 'jukundase@gmail.com',             // form messages are delivered here (FormSubmit, free)
  currency: 'RWF',
  // Delivery text shown on the site. Do not promise delivery until the business confirms it.
  deliveryInfo: '[EDIT: areas you deliver to and typical timing.] Availability is confirmed by Chez Fifi for each order.',
  feeInfo: '[EDIT: describe your delivery fees.] The fee for your location is confirmed before the order is final.',
  // Optional fee table. Leave empty [] until fees are confirmed. Example: [{area:'Kigali Downtown', fee:1000}]
  deliveryZones: []
};

/* ---------- 2. PRODUCT CATALOGUE (edit here) ----------
   Placeholders only. For each real product set: name, price (number in RWF, or null),
   sizes / colors (only what is truly available; [] hides the selector), desc, img, cat, isNew.
   img: put your photo in /images and use its file name. */
const PRODUCTS = [
  { id: 'p1', name: 'Product name 1', price: null, sizes: [], colors: [], desc: '[EDIT: description]', img: 'images/p1.jpg', fb: 'images/p1.svg', cat: 'Collection one',   isNew: true },
  { id: 'p2', name: 'Product name 2', price: null, sizes: [], colors: [], desc: '[EDIT: description]', img: 'images/p2.jpg', fb: 'images/p2.svg', cat: 'Collection one',   isNew: true },
  { id: 'p3', name: 'Product name 3', price: null, sizes: [], colors: [], desc: '[EDIT: description]', img: 'images/p3.jpg', fb: 'images/p3.svg', cat: 'Collection two',   isNew: true },
  { id: 'p4', name: 'Product name 4', price: null, sizes: [], colors: [], desc: '[EDIT: description]', img: 'images/p4.jpg', fb: 'images/p4.svg', cat: 'Collection two',   isNew: true },
  { id: 'p5', name: 'Product name 5', price: null, sizes: [], colors: [], desc: '[EDIT: description]', img: 'images/p5.jpg', fb: 'images/p5.svg', cat: 'Collection three', isNew: false },
  { id: 'p6', name: 'Product name 6', price: null, sizes: [], colors: [], desc: '[EDIT: description]', img: 'images/p6.jpg', fb: 'images/p6.svg', cat: 'Collection three', isNew: false },
  { id: 'p7', name: 'Product name 7', price: null, sizes: [], colors: [], desc: '[EDIT: description]', img: 'images/p7.jpg', fb: 'images/p7.svg', cat: 'Collection one',   isNew: false },
  { id: 'p8', name: 'Product name 8', price: null, sizes: [], colors: [], desc: '[EDIT: description]', img: 'images/p8.jpg', fb: 'images/p8.svg', cat: 'Collection two',   isNew: false }
];

/* ---------- 3. CODE ---------- */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const wa = text => 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(text);
  const money = p => (p == null ? 'Ask for price' : p.toLocaleString('en-US') + ' ' + CONFIG.currency);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const find = id => PRODUCTS.find(p => p.id === id);

  /* nav */
  const nav = $('#nav'), burger = $('.burger'), menu = $('#menu');
  addEventListener('scroll', () => nav.classList.toggle('solid', scrollY > 40), { passive: true });
  const setMenu = o => { menu.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; };
  burger.onclick = () => setMenu(!menu.classList.contains('open'));
  menu.onclick = e => { if (e.target.closest('a')) setMenu(false); };
  addEventListener('keydown', e => { if (e.key === 'Escape') { setMenu(false); toggleCart(false); } });

  /* delivery text + whatsapp links */
  $('#deliveryInfo').textContent = CONFIG.deliveryInfo;
  $('#feeInfo').textContent = CONFIG.feeInfo;
  document.querySelectorAll('[data-wa-text]').forEach(a => a.href = wa(a.dataset.waText));

  /* product cards */
  function card(p) {
    const opts = (p.sizes.length ? '<select aria-label="Size" data-k="size">' + p.sizes.map(s => '<option>' + esc(s) + '</option>').join('') + '</select>' : '') +
                 (p.colors.length ? '<select aria-label="Colour" data-k="color">' + p.colors.map(s => '<option>' + esc(s) + '</option>').join('') + '</select>' : '');
    const msg = 'Hello Chez Fifi, I am interested in: ' + p.name + (p.price != null ? ' (' + money(p.price) + ')' : '');
    return '<article class="card reveal" data-id="' + p.id + '"><div class="ph"><img src="' + esc(p.img) + '" onerror="this.onerror=null;this.src=\'' + esc(p.fb) + '\'" alt="' + esc(p.name) + ' (illustrative image)" loading="lazy">' +
      (p.isNew ? '<span class="tag">NEW</span>' : '') + '<button class="quick" data-add>Add to cart</button></div>' +
      '<h3>' + esc(p.name) + '</h3><p class="price">' + money(p.price) + '</p><p>' + esc(p.desc) + '</p>' +
      (opts ? '<div class="opts">' + opts + '</div>' : '') +
      '<a class="order" href="' + wa(msg) + '" target="_blank" rel="noopener">Order on WhatsApp</a></article>';
  }
  const cats = ['All', ...new Set(PRODUCTS.map(p => p.cat))];
  const grid = $('#grid'), chips = $('#chips');
  function drawGrid(cat) {
    grid.innerHTML = PRODUCTS.filter(p => cat === 'All' || p.cat === cat).map(card).join('');
    chips.innerHTML = cats.map(c => '<button class="' + (c === cat ? 'on' : '') + '" data-c="' + esc(c) + '">' + esc(c) + '</button>').join('');
    observe();
  }
  chips.onclick = e => { const b = e.target.closest('button'); if (b) drawGrid(b.dataset.c); };
  document.querySelectorAll('.tile').forEach(t => t.addEventListener('click', () => drawGrid(t.dataset.cat)));
  $('#newGrid').innerHTML = PRODUCTS.filter(p => p.isNew).map(card).join('');
  drawGrid('All');

  /* scroll reveal */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .12 }) : null;
  function observe() { document.querySelectorAll('.reveal:not(.in)').forEach((el, i) => { if (io) { el.style.transitionDelay = (i % 4) * .08 + 's'; io.observe(el); } else el.classList.add('in'); }); }
  observe();

  /* ---------- cart (demonstration, saved in this browser only) ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('cf-cart') || '[]'); } catch (e) {}
  const save = () => { try { localStorage.setItem('cf-cart', JSON.stringify(cart)); } catch (e) {} };
  const toggleCart = o => { document.body.classList.toggle('cart', o); $('#drawer').setAttribute('aria-hidden', !o); };
  $('#openCart').onclick = () => toggleCart(true);
  $('#closeCart').onclick = $('#scrim').onclick = () => toggleCart(false);

  document.addEventListener('click', e => {
    const add = e.target.closest('[data-add]');
    if (add) {
      const c = add.closest('.card'), id = c.dataset.id;
      const size = (c.querySelector('[data-k=size]') || {}).value || '', color = (c.querySelector('[data-k=color]') || {}).value || '';
      const hit = cart.find(i => i.id === id && i.size === size && i.color === color);
      hit ? hit.q++ : cart.push({ id, size, color, q: 1 });
      draw(); const b = $('#openCart'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
    }
    const q = e.target.closest('[data-q]');
    if (q) { const i = cart[+q.dataset.i]; i.q += +q.dataset.q; if (i.q < 1) cart.splice(+q.dataset.i, 1); draw(); }
  });

  function draw() {
    save();
    $('#count').textContent = cart.reduce((n, i) => n + i.q, 0);
    $('#items').innerHTML = cart.length ? cart.map((i, n) => { const p = find(i.id); if (!p) return '';
      return '<div class="it"><img src="' + esc(p.img) + '" onerror="this.onerror=null;this.src=\'' + esc(p.fb) + '\'" alt=""><div><b>' + esc(p.name) + '</b><small>' + [i.size, i.color].filter(Boolean).map(esc).join(' · ') + ' ' + money(p.price) + '</small></div>' +
        '<div class="qty"><button data-q="-1" data-i="' + n + '" aria-label="Remove one">-</button>' + i.q + '<button data-q="1" data-i="' + n + '" aria-label="Add one">+</button></div></div>'; }).join('')
      : '<p class="small">Your cart is empty. Add a product to try the demonstration.</p>';
  }
  draw();

  const how = () => document.querySelector('[name=how]:checked').value;
  const zone = $('#cZone');
  if (CONFIG.deliveryZones.length) { zone.innerHTML = '<option value="">Choose a zone</option>' + CONFIG.deliveryZones.map(z => '<option value="' + z.fee + '">' + esc(z.area) + '</option>').join(''); $('#zoneWrap').hidden = false; }
  const feeText = () => { const o = zone.selectedOptions[0]; return (CONFIG.deliveryZones.length && o && o.value) ? 'Delivery fee: ' + (+o.value).toLocaleString('en-US') + ' ' + CONFIG.currency + ' (to be confirmed by Chez Fifi)' : 'Delivery fee: to be confirmed by Chez Fifi'; };
  document.querySelectorAll('[name=how]').forEach(r => r.onchange = () => { $('#delBox').hidden = how() !== 'Delivery'; $('#cFee').textContent = feeText(); });
  zone.onchange = () => $('#cFee').textContent = feeText();

  $('#order').onclick = () => {
    const st = $('#cStatus'); st.className = 'status';
    if (!cart.length) { st.textContent = 'Add at least one product first.'; st.classList.add('err'); return; }
    const del = how() === 'Delivery', loc = $('#cLoc').value.trim();
    if (del && !loc) { st.textContent = 'Please enter your delivery location.'; st.classList.add('err'); return; }
    let t = 'Hello Chez Fifi, I would like to order:\n' + cart.map(i => { const p = find(i.id); return '- ' + i.q + ' x ' + p.name + (i.size ? ', size ' + i.size : '') + (i.color ? ', ' + i.color : '') + ' (' + money(p.price) + ')'; }).join('\n');
    t += '\n\nReceive by: ' + how();
    if (del) t += '\nLocation: ' + loc + '\n' + feeText();
    if ($('#cName').value.trim()) t += '\nName: ' + $('#cName').value.trim();
    t += '\n\nPlease confirm availability and total.';
    open(wa(t), '_blank', 'noopener');
    st.textContent = 'WhatsApp opened with your order. Please press send there. Chez Fifi will confirm availability.';
  };

  /* ---------- forms: only report success if delivery really succeeded ---------- */
  document.querySelectorAll('form[data-form]').forEach(f => {
    const st = f.querySelector('.status'), btn = f.querySelector('button[type=submit]');
    const say = (m, c) => { st.textContent = m; st.className = 'status ' + (c || ''); };
    f.addEventListener('submit', async e => {
      e.preventDefault(); let ok = true;
      f.querySelectorAll('[required]').forEach(x => { const v = x.value.trim(); const bad = !v || (x.type === 'email' && !/^\S+@\S+\.\S+$/.test(v)); x.classList.toggle('bad', bad); if (bad) ok = false; });
      if (!ok) return say('Please complete every field correctly.', 'err');
      if (f.querySelector('.hp').value) return;
      const d = Object.fromEntries(new FormData(f)); d._subject = 'Chez Fifi: ' + f.dataset.form; d._template = 'table'; d._captcha = 'false'; if (d.email) d._replyto = d.email;
      btn.disabled = true; say('Sending…');
      try {
        const r = await fetch('https://formsubmit.co/ajax/' + CONFIG.email, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) });
        const o = await r.json().catch(() => ({}));
        if (r.ok && (o.success === true || o.success === 'true')) { say('Thank you. Your message was sent and Chez Fifi will reply.', 'ok'); f.reset(); }
        else throw 0;
      } catch (_) { say('Your message was NOT sent. Please use WhatsApp or call 0788 593 313.', 'err'); }
      finally { btn.disabled = false; }
    });
  });
  $('#yr').textContent = new Date().getFullYear();
})();
