/* =====================================================================
   CHACON HATS — interacciones del preview
   Vanilla JS, sin dependencias. Espejo de lo que hará el tema Dawn.
   ===================================================================== */
(function () {
  "use strict";
  const CDN = window.CHACON_CDN;
  const PRODUCTS = window.CHACON_PRODUCTS || [];
  const fmt = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: 0 });
  const STORE = "https://chaconhatss.myshopify.com";
  // Acepta rutas locales (assets/…) o URLs absolutas; si no, asume archivo del CDN de Shopify.
  const imgUrl = s => /^(https?:|assets\/|\.|\/)/.test(s) ? s : CDN + s;

  /* ---------- Render de tarjeta de producto ---------- */
  function card(p) {
    const url = `${STORE}/products/${p.handle}`;
    const front = imgUrl(p.img[0]);
    const back = imgUrl(p.img[1] || p.img[0]);
    const name = escapeHtml(strip(p.name));
    let badge = "";
    if (p.soldOut) badge = `<span class="card__badge card__badge--sold">Agotado</span>`;
    else if (p.tempPhoto) badge = `<span class="card__badge" style="background:var(--red)">Foto referencial</span>`;
    const quick = p.soldOut
      ? `<button class="btn btn--block btn--ghost" data-notify="${p.handle}" type="button">Avísame</button>`
      : `<button class="btn btn--block btn--on-dark" data-add="${p.handle}" type="button">Agregar +</button>`;
    return `
      <article class="card${p.soldOut ? ' is-sold' : ''}">
        <div class="card__media">
          <a href="${url}" target="_blank" rel="noopener" aria-label="${name}" style="position:absolute;inset:0;z-index:1">
            ${badge}
            <img class="is-front" src="${front}" alt="${name} — Chacon Hats" loading="lazy" width="600" height="600">
            <img class="is-back" src="${back}" alt="" loading="lazy" width="600" height="600" aria-hidden="true">
          </a>
          <span class="card__quick">${quick}</span>
        </div>
        <a class="card__body" href="${url}" target="_blank" rel="noopener">
          <span class="card__name">${name}</span>
          <span class="card__price">${fmt.format(p.price)}</span>
        </a>
        <div class="card__line">31 Hats · Edición limitada</div>
      </article>`;
  }

  function renderInto(sel, list) {
    const el = document.querySelector(sel);
    if (el) el.innerHTML = list.map(card).join("");
  }

  /* ---------- Helpers ---------- */
  function strip(name) { return name.replace(/"/g, "").replace(/\s+/g, " ").trim(); }
  function escapeHtml(s) { return s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

  /* ---------- Home: poblar grids ---------- */
  function initHome() {
    const featured = PRODUCTS.filter(p => p.featured);
    renderInto("[data-grid='featured']", featured.slice(0, 8));
    renderInto("[data-grid='all']", PRODUCTS);
    // lookbook usa las 2as fotos de algunos best sellers
    const look = document.querySelector("[data-lookbook]");
    if (look) {
      const picks = featured.slice(0, 6);
      look.innerHTML = picks.map(p => `
        <figure>
          <img src="${imgUrl(p.img[1] || p.img[0])}" alt="${escapeHtml(strip(p.name))} lookbook" loading="lazy">
          <figcaption>${escapeHtml(strip(p.name))}</figcaption>
        </figure>`).join("");
    }
  }

  /* ---------- Drawer móvil ---------- */
  function initDrawer() {
    const drawer = document.querySelector("[data-drawer]");
    if (!drawer) return;
    const open = document.querySelector("[data-drawer-open]");
    const closers = drawer.querySelectorAll("[data-drawer-close]");
    const set = v => { drawer.setAttribute("aria-hidden", String(!v)); document.body.style.overflow = v ? "hidden" : ""; };
    open && open.addEventListener("click", () => set(true));
    closers.forEach(c => c.addEventListener("click", () => set(false)));
    document.addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
  }

  /* ---------- Acordeones ---------- */
  function initAccordions() {
    document.querySelectorAll(".acc__btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const panel = btn.nextElementSibling;
        const open = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!open));
        panel.style.maxHeight = open ? "0" : panel.scrollHeight + "px";
      });
    });
  }

  /* ---------- Galería PDP: thumbs + zoom ---------- */
  function initGallery() {
    const main = document.querySelector(".pdp__main");
    if (!main) return;
    const mainImg = main.querySelector("img");
    document.querySelectorAll(".pdp__thumbs button").forEach(b => {
      b.addEventListener("click", () => {
        document.querySelectorAll(".pdp__thumbs button").forEach(x => x.setAttribute("aria-current", "false"));
        b.setAttribute("aria-current", "true");
        mainImg.src = b.querySelector("img").src;
        main.classList.remove("is-zoom");
      });
    });
    main.addEventListener("click", () => main.classList.toggle("is-zoom"));
  }

  /* ---------- Sticky buy bar (móvil) ---------- */
  function initStickyBuy() {
    const bar = document.querySelector(".sticky-buy");
    const anchor = document.querySelector("[data-buy-anchor]");
    if (!bar || !anchor) return;
    const io = new IntersectionObserver(([e]) => bar.classList.toggle("is-on", !e.isIntersecting), { threshold: 0 });
    io.observe(anchor);
  }

  /* ---------- Newsletter stub ---------- */
  function initForms() {
    document.querySelectorAll("[data-newsletter]").forEach(f => {
      f.addEventListener("submit", e => {
        e.preventDefault();
        f.innerHTML = '<p class="lead" style="margin:0">¡Listo! Eres de los primeros en enterarte de cada drop. 🖤</p>';
      });
    });
  }

  /* ---------- PDP: productos relacionados ---------- */
  function initRelated() {
    const el = document.querySelector("[data-grid='related']");
    if (!el) return;
    const exclude = el.getAttribute("data-exclude");
    const pool = PRODUCTS.filter(p => p.handle !== exclude);
    const featured = pool.filter(p => p.featured);
    const list = (featured.length >= 4 ? featured : pool).slice(0, 4);
    el.innerHTML = list.map(card).join("");
  }

  /* ---------- Carrito (demo de UX, checkout real en Shopify) ---------- */
  const Cart = (() => {
    const items = new Map();
    const byHandle = h => PRODUCTS.find(p => p.handle === h);
    function render() {
      const wrap = document.querySelector("[data-cart-items]");
      const totalEl = document.querySelector("[data-cart-total]");
      const badge = document.querySelector("[data-cart-open]");
      if (!wrap) return;
      let total = 0, count = 0;
      if (items.size === 0) {
        wrap.innerHTML = '<p class="muted" style="padding:24px 0;text-align:center">Tu carrito está vacío.</p>';
      } else {
        wrap.innerHTML = [...items.values()].map(({ p, qty }) => {
          total += p.price * qty; count += qty;
          return `<div class="cart-item">
            <img src="${imgUrl(p.img[0])}" alt="" width="64" height="64">
            <div class="cart-item__info">
              <div class="cart-item__name">${escapeHtml(strip(p.name))}</div>
              <div class="muted" style="font-size:.78rem">${fmt.format(p.price)}</div>
              <div class="cart-item__qty">
                <button data-dec="${p.handle}" aria-label="Quitar uno">−</button><span>${qty}</span><button data-inc="${p.handle}" aria-label="Agregar uno">+</button>
              </div>
            </div>
            <button class="cart-item__rm" data-rm="${p.handle}" aria-label="Eliminar">×</button>
          </div>`;
        }).join("");
      }
      if (totalEl) totalEl.textContent = fmt.format(total);
      if (badge) badge.setAttribute("data-count", String(count));
    }
    function set(handle, delta) {
      const p = byHandle(handle); if (!p) return;
      const cur = items.get(handle) || { p, qty: 0 };
      cur.qty += delta;
      if (cur.qty <= 0) items.delete(handle); else items.set(handle, cur);
      render();
    }
    return {
      add: h => { set(h, 1); open(true); },
      render,
      bind() {
        document.addEventListener("click", e => {
          const t = e.target.closest("[data-add],[data-inc],[data-dec],[data-rm],[data-cart-open],[data-cart-close],[data-notify]");
          if (!t) return;
          if (t.dataset.add != null) { e.preventDefault(); this.add(t.dataset.add); }
          else if (t.dataset.inc != null) set(t.dataset.inc, 1);
          else if (t.dataset.dec != null) set(t.dataset.dec, -1);
          else if (t.dataset.rm != null) { const c = items.get(t.dataset.rm); if (c) set(t.dataset.rm, -c.qty); }
          else if (t.dataset.cartOpen != null) { e.preventDefault(); open(true); }
          else if (t.dataset.cartClose != null) open(false);
          else if (t.dataset.notify != null) { e.preventDefault(); t.textContent = "Te avisamos 🖤"; t.disabled = true; }
        });
        document.addEventListener("keydown", e => { if (e.key === "Escape") open(false); });
        render();
      }
    };
    function open(v) {
      const el = document.querySelector("[data-cart]");
      if (!el) return;
      el.setAttribute("aria-hidden", String(!v));
      document.body.style.overflow = v ? "hidden" : "";
    }
  })();

  document.addEventListener("DOMContentLoaded", () => {
    initHome(); initRelated(); initDrawer(); initAccordions(); initGallery(); initStickyBuy(); initForms();
    Cart.bind();
  });
})();
