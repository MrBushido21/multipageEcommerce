/* ================================================================
   LUXE — main.js
   ================================================================ */

/* ── Navbar: add .scrolled when page is scrolled ────────────── */
(function () {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  const update = () => nav.classList.toggle('scrolled', window.scrollY > 24);
  update();
  window.addEventListener('scroll', update, { passive: true });
})();

/* ── Mobile menu (full-screen overlay) ──────────────────────── */
(function () {
  const burger     = document.querySelector('.nav-burger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (!burger || !mobileMenu) return;

  function open() {
    burger.classList.add('is-open');
    mobileMenu.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    burger.setAttribute('aria-expanded', 'true');
  }
  function close() {
    burger.classList.remove('is-open');
    mobileMenu.classList.remove('is-open');
    document.body.style.overflow = '';
    burger.setAttribute('aria-expanded', 'false');
  }
  function toggle() { burger.classList.contains('is-open') ? close() : open(); }

  burger.addEventListener('click', toggle);

  /* Close on any mobile link click */
  mobileMenu.querySelectorAll('.mobile-link').forEach(link =>
    link.addEventListener('click', close)
  );

  /* Close on Escape */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
  });
})();

/* ── Hero Swiper ─────────────────────────────────────────────── */
(function () {
  if (!document.querySelector('.hero-swiper')) return;

  new Swiper('.hero-swiper', {
    loop:        true,
    speed:       900,
    effect:      'fade',
    fadeEffect:  { crossFade: true },
    autoplay:    { delay: 5500, disableOnInteraction: false },
    pagination:  { el: '.hero-pagination', clickable: true },
    navigation:  { nextEl: '.hero-next', prevEl: '.hero-prev' },
    a11y:        { enabled: true },
  });
})();

/* ── Products Swiper ─────────────────────────────────────────── */
(function () {
  if (!document.querySelector('.products-swiper')) return;

  new Swiper('.products-swiper', {
    slidesPerView: 'auto',
    spaceBetween:  20,
    grabCursor:    true,
    navigation: {
      nextEl: '.prod-next',
      prevEl: '.prod-prev',
    },
    breakpoints: {
      0:    { spaceBetween: 12 },
      768:  { spaceBetween: 16 },
      1024: { spaceBetween: 20 },
    },
  });
})();

/* ── Brands autoplay Swiper ──────────────────────────────────── */
(function () {
  if (!document.querySelector('.brands-swiper')) return;

  new Swiper('.brands-swiper', {
    slidesPerView: 'auto',
    speed:         4000,
    autoplay:      { delay: 0, disableOnInteraction: false },
    loop:          true,
    freeMode:      true,
    allowTouchMove: false,
  });
})();

/* ── Scroll reveal (IntersectionObserver) ────────────────────── */
(function () {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in-view');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach(el => obs.observe(el));
})();

/* ── Auth tabs ───────────────────────────────────────────────── */
(function () {
  const tabs   = document.querySelectorAll('.auth-tab');
  const panels = document.querySelectorAll('.auth-form-panel');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t   => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById(tab.dataset.target);
      if (target) target.classList.add('active');
    });
  });
})();

/* ── Account sidebar nav ─────────────────────────────────────── */
(function () {
  const navItems = document.querySelectorAll('.acc-nav-item[data-panel]');
  if (!navItems.length) return;

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      navItems.forEach(n => n.classList.remove('active'));
      item.classList.add('active');
      /* Could show/hide panels here — for demo just visual */
    });
  });
})();

/* ── Account content tabs ────────────────────────────────────── */
(function () {
  const tabs   = document.querySelectorAll('.acc-tab');
  const panels = document.querySelectorAll('.acc-panel');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t   => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById(tab.dataset.target);
      if (target) target.classList.add('active');
    });
  });
})();

/* ── Quantity controls ───────────────────────────────────────── */
(function () {
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-qty]');
    if (!btn) return;
    const ctrl = btn.closest('.qty-ctrl');
    const val  = ctrl?.querySelector('.qty-val');
    if (!val) return;
    const n = parseInt(val.textContent, 10);
    if (btn.dataset.qty === 'minus' && n > 1) val.textContent = n - 1;
    if (btn.dataset.qty === 'plus')            val.textContent = n + 1;
    updateCartTotal();
  });
})();

/* ── Cart item remove ────────────────────────────────────────── */
(function () {
  document.addEventListener('click', e => {
    const btn = e.target.closest('.cart-remove');
    if (!btn) return;
    const item = btn.closest('.cart-item');
    if (!item) return;
    item.style.transition = 'opacity .25s, transform .25s';
    item.style.opacity    = '0';
    item.style.transform  = 'translateX(-12px)';
    setTimeout(() => { item.remove(); updateCartTotal(); }, 260);
  });
})();

/* ── Cart total update ───────────────────────────────────────── */
function updateCartTotal() {
  const items = document.querySelectorAll('.cart-item');
  const subtotalEl = document.getElementById('cart-subtotal');
  const totalEl    = document.getElementById('cart-total');
  if (!subtotalEl) return;

  let subtotal = 0;
  items.forEach(item => {
    const priceEl = item.querySelector('[data-price]');
    const qtyEl   = item.querySelector('.qty-val');
    if (priceEl && qtyEl) {
      subtotal += parseFloat(priceEl.dataset.price) * parseInt(qtyEl.textContent, 10);
    }
  });
  subtotalEl.textContent = formatPrice(subtotal);
  if (totalEl) totalEl.textContent = formatPrice(subtotal + 5);
}

function formatPrice(n) {
  return '$' + n.toLocaleString('en-US');
}

/* ── Add to cart ─────────────────────────────────────────────── */
(function () {
  document.addEventListener('click', e => {
    const btn = e.target.closest('.btn-add-cart, .add-to-cart-btn');
    if (!btn) return;

    /* Badge bump */
    const badge = document.querySelector('.nav-badge');
    if (badge) {
      const n = parseInt(badge.textContent || '0', 10);
      badge.textContent = n + 1;
      badge.animate(
        [{ transform: 'scale(1.8)', background: '#FFB830' },
         { transform: 'scale(1)',   background: '' }],
        { duration: 320, fill: 'none' }
      );
    }

    /* Button feedback */
    const orig = btn.innerHTML;
    btn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20,6 9,17 4,12"></polyline></svg> Added';
    btn.classList.add('added');
    setTimeout(() => { btn.innerHTML = orig; btn.classList.remove('added'); }, 1600);
  });
})();

/* ── Wishlist toggle ─────────────────────────────────────────── */
(function () {
  document.addEventListener('click', e => {
    const btn = e.target.closest('.product-fav');
    if (!btn) return;
    btn.classList.toggle('active');
    const icon = btn.querySelector('svg');
    if (icon) icon.style.fill = btn.classList.contains('active') ? 'currentColor' : 'none';
  });
})();

/* ── Delivery option selection ───────────────────────────────── */
(function () {
  document.addEventListener('click', e => {
    const opt = e.target.closest('.delivery-opt');
    if (!opt) return;
    const group = opt.closest('.delivery-opts');
    group?.querySelectorAll('.delivery-opt').forEach(o => o.classList.remove('selected'));
    opt.classList.add('selected');
  });
})();

/* ── Payment method selection ────────────────────────────────── */
(function () {
  document.addEventListener('click', e => {
    const opt = e.target.closest('.pay-opt');
    if (!opt) return;
    document.querySelectorAll('.pay-opt').forEach(o => o.classList.remove('selected'));
    opt.classList.add('selected');
    /* Show/hide card fields */
    const cardFields = document.getElementById('card-fields');
    if (cardFields) {
      cardFields.style.display = opt.dataset.method === 'card' ? 'block' : 'none';
    }
  });
})();

/* ── Checkout step navigation ────────────────────────────────── */
(function () {
  const nextBtns = document.querySelectorAll('[data-next-step]');
  const prevBtns = document.querySelectorAll('[data-prev-step]');
  if (!nextBtns.length && !prevBtns.length) return;

  const steps     = document.querySelectorAll('.ck-step');
  const connectors= document.querySelectorAll('.ck-connector');
  const panels    = document.querySelectorAll('.ck-panel');
  let current = 1;

  function goTo(n) {
    if (n < 1 || n > steps.length) return;
    current = n;

    steps.forEach((s, i) => {
      s.classList.toggle('active', i + 1 === n);
      s.classList.toggle('done',   i + 1 < n);
    });
    connectors.forEach((c, i) => {
      c.classList.toggle('done', i + 1 < n);
    });
    panels.forEach((p, i) => {
      p.style.display = i + 1 === n ? 'block' : 'none';
    });
  }

  nextBtns.forEach(btn =>
    btn.addEventListener('click', () => goTo(current + 1))
  );
  prevBtns.forEach(btn =>
    btn.addEventListener('click', () => goTo(current - 1))
  );
})();

/* ── Countdown timer (promo banner) ─────────────────────────── */
(function () {
  const units = {
    h: document.getElementById('cd-h'),
    m: document.getElementById('cd-m'),
    s: document.getElementById('cd-s'),
  };
  if (!units.s) return;

  let total = 8 * 3600 + 43 * 60 + 11;

  setInterval(() => {
    if (total <= 0) return;
    total--;
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    if (units.h) units.h.textContent = String(h).padStart(2, '0');
    if (units.m) units.m.textContent = String(m).padStart(2, '0');
    if (units.s) units.s.textContent = String(s).padStart(2, '0');
  }, 1000);
})();
