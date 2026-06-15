/* =====================================================================
   CHACON HATS — Layout compartido (header / drawer / footer / carrito)
   Se inyecta en cada página: una sola fuente de verdad para la navegación.
   Uso en el HTML:  <div data-layout="header"></div> ... <div data-layout="footer"></div>
   La página activa se marca con  <body data-page="inicio|catalogo|nosotros|...">
   ===================================================================== */
(function () {
  "use strict";
  const LOGO = "https://chaconhatss.myshopify.com/cdn/shop/files/Chacon_Hats_LOGO_3_White_Black_3.png";
  const IG = "https://www.instagram.com/chacon_hatss";
  const TT = "https://www.tiktok.com/@chacon.hatss";
  const STORE = "https://chaconhatss.myshopify.com";
  const page = document.body.dataset.page || "";

  const NAV = [
    { id: "inicio",   label: "Inicio",   href: "index.html" },
    { id: "catalogo", label: "Catálogo", href: STORE + "/collections/all", ext: true },
    { id: "lookbook", label: "Lookbook", href: "index.html#lookbook" },
    { id: "nosotros", label: "Nosotros", href: "nosotros.html" },
    { id: "contacto", label: "Contacto", href: "contacto.html" }
  ];

  const ic = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
    user:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
    cart:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/></svg>',
    burger: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
    close:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    ig:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    tt:     '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 3c.3 2.2 1.6 3.7 3.8 3.9v2.6c-1.4.1-2.7-.3-3.8-1v5.9c0 3.4-2.6 5.7-5.7 5.7-3 0-5.3-2.2-5.3-5.1 0-3 2.4-5.2 5.6-4.9v2.7c-.4-.1-.9-.2-1.3-.1-1.3.1-2.2 1.1-2.1 2.5.1 1.3 1.1 2.2 2.4 2.1 1.4-.1 2.2-1.1 2.2-2.6V3H16Z"/></svg>'
  };

  const navLinks = NAV.map(n =>
    `<a href="${n.href}"${n.ext ? ' target="_blank" rel="noopener"' : ''}${n.id === page ? ' aria-current="page"' : ''}>${n.label}</a>`
  ).join("");

  const header = `
    <div class="announce">Envío <strong>GRATIS</strong> en compras desde <strong>$2,800</strong> · Envíos a todo México</div>
    <header class="site-header">
      <div class="wrap site-header__bar">
        <button class="icon-btn burger" data-drawer-open aria-label="Abrir menú">${ic.burger}</button>
        <a class="site-header__logo" href="index.html" aria-label="Chacon Hats Store — inicio"><img src="${LOGO}" alt="Chacon Hats Store"></a>
        <nav class="nav" aria-label="Principal">${navLinks}</nav>
        <div class="header-actions">
          <button class="icon-btn" aria-label="Buscar">${ic.search}</button>
          <a class="icon-btn" href="${STORE}/account" target="_blank" rel="noopener" aria-label="Cuenta">${ic.user}</a>
          <button class="icon-btn cart-count" data-cart-open data-count="0" aria-label="Carrito">${ic.cart}</button>
        </div>
      </div>
    </header>
    <div class="drawer" data-drawer aria-hidden="true">
      <div class="drawer__scrim" data-drawer-close></div>
      <nav class="drawer__panel" aria-label="Menú móvil">
        <button class="icon-btn" data-drawer-close aria-label="Cerrar" style="align-self:flex-end;margin-bottom:8px;width:26px;height:26px">${ic.close}</button>
        ${NAV.concat([{label:"FAQ",href:"faq.html"},{label:"Guía de tallas",href:"tallas.html"}]).map(n =>
          `<a href="${n.href}"${n.ext ? ' target="_blank" rel="noopener"' : ''} data-drawer-close>${n.label}</a>`).join("")}
        <div class="social-row" style="margin-top:18px">
          <a class="social-pill" href="${IG}" target="_blank" rel="noopener">${ic.ig} Instagram</a>
          <a class="social-pill" href="${TT}" target="_blank" rel="noopener">${ic.tt} TikTok</a>
        </div>
      </nav>
    </div>
    <!-- CART DRAWER -->
    <div class="cart" data-cart aria-hidden="true">
      <div class="drawer__scrim" data-cart-close></div>
      <aside class="cart__panel" aria-label="Carrito">
        <div class="cart__head">
          <span class="eyebrow">Tu carrito</span>
          <button class="icon-btn" data-cart-close aria-label="Cerrar" style="width:24px;height:24px">${ic.close}</button>
        </div>
        <div class="cart__items" data-cart-items></div>
        <div class="cart__foot">
          <div class="cart__total"><span>Subtotal</span><strong data-cart-total>$0</strong></div>
          <p class="muted" style="font-size:.7rem;margin:.4rem 0 0">Demo de UX. El pago real se procesa en el checkout seguro de Shopify.</p>
          <a class="btn btn--block btn--lg" href="${STORE}/cart" target="_blank" rel="noopener" style="margin-top:12px">Finalizar en Shopify</a>
        </div>
      </aside>
    </div>`;

  const footer = `
    <footer class="site-footer">
      <div class="wrap">
        <div class="footer-grid">
          <div class="footer-col">
            <a class="footer-logo" href="index.html"><img src="${LOGO}" alt="Chacon Hats Store"></a>
            <p style="margin-top:14px;color:var(--on-dark-60);font-size:.9rem;max-width:34ch">Modelos exclusivos. Lleva lo que pocos tienen, solo con nosotros.</p>
            <div class="pay-row"><span>AMEX</span><span>MASTERCARD</span><span>VISA</span></div>
          </div>
          <div class="footer-col">
            <h4>Tienda</h4>
            <ul>
              <li><a href="${STORE}/collections/all" target="_blank" rel="noopener">Catálogo completo</a></li>
              <li><a href="index.html#catalogo">Best sellers</a></li>
              <li><a href="index.html#lookbook">Lookbook</a></li>
              <li><a href="tallas.html">Guía de tallas</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Ayuda</h4>
            <ul>
              <li><a href="nosotros.html">Sobre nosotros</a></li>
              <li><a href="contacto.html">Contacto</a></li>
              <li><a href="faq.html">Preguntas frecuentes</a></li>
              <li><a href="faq.html#envios">Envíos y cambios</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 Chacon Hats Store</span>
          <span class="footer-social"><a href="${IG}" target="_blank" rel="noopener">@chacon_hatss</a> · <a href="${TT}" target="_blank" rel="noopener">@chacon.hatss</a></span>
          <span>Hecho en México · 31 Hats</span>
        </div>
      </div>
    </footer>`;

  // Inyectar
  const h = document.querySelector('[data-layout="header"]');
  const f = document.querySelector('[data-layout="footer"]');
  if (h) h.outerHTML = header;
  if (f) f.outerHTML = footer;

  // Exponer iconos sociales para otras vistas
  window.CHACON_ICONS = ic;
  window.CHACON_LINKS = { IG, TT, STORE };
})();
