# Chacon Hats Store — Upgrade

Mejora de diseño, UX, contenido y conversión para **chaconhatss.myshopify.com**,
**conservando** la marca: blanco/negro streetwear, tipografía **Oswald**, línea **31 Hats**, español (MX), MXN.
Cero rebranding. Todos los productos, precios, handles e imágenes son los reales.

## Qué hay aquí

```
chacon-hats-upgrade/
├─ index.html              ← Home (hero, marquee, best sellers, lookbook, testimonios, catálogo)
├─ product.html            ← Ficha de producto (demo: Crystals Black)
├─ nosotros.html           ← Historia de marca
├─ faq.html                ← FAQ + Envíos y cambios (#envios)
├─ contacto.html           ← Contacto (IG/TikTok reales; WhatsApp/email a completar)
├─ tallas.html             ← Guía de tallas (unitalla snapback)
├─ assets/
│  ├─ css/theme.css        ← Sistema de diseño con los tokens EXACTOS del tema en vivo
│  └─ js/
│     ├─ layout.js         ← Header/footer/menú/CARRITO compartidos (1 sola fuente)
│     ├─ products.js       ← Catálogo real (23 productos) + descripciones de marca
│     └─ app.js            ← Hover, acordeones, zoom, sticky-buy, quick-add → carrito
├─ copy/
│  └─ contenido.md         ← Historia de marca · 23 descripciones · FAQ · envíos · tallas
├─ shopify/                ← Para llevarlo al tema REAL (Dawn 15.2)
│  ├─ INSTALL.md           ← Paso a paso (arreglos sin código + secciones nuevas)
│  ├─ sections/*.liquid    ← Barra de confianza · Declaración de marca · Lookbook (aditivas)
│  └─ assets/chacon.css    ← Polish opcional para Dawn
└─ README.md
```

> **6 páginas navegables** con header/footer consistentes (inyectados por `layout.js`).
> El **carrito-drawer** y el **quick-add** son demo de UX (el pago real se hace en el checkout de Shopify).
> Hay un modelo marcado **“Agotado”** como demostración del badge (es ilustrativo, no stock real).

## Tokens de marca (extraídos 1:1 del tema en vivo, no inventados)

- **Tema base:** Shopify **Dawn 15.2** (Online Store 2.0).
- **Tipografía:** **Oswald** (Google Font), pesos 400/700 — headings y body. Igual que la tienda.
- **Color:** `#FFFFFF` blanco · `#121212` casi negro · `#000000` negro · `#FF0101` rojo (acento ya existente, usado solo en urgencia/oferta).
- **Logo:** `Chacon_Hats_LOGO_3_White_Black_3.png` · **Hero:** `CHACON_HATS_SHOPIFY_3.png`.

## Cómo previsualizar (sin instalar nada salvo Python)

```powershell
cd C:\Users\xxxv4\OneDrive\Documentos\code\chacon-hats-upgrade
python -m http.server 4773
# abre http://localhost:4773/index.html  y  /product.html
```

> Las fotos cargan desde el CDN de Shopify de la propia tienda, así que se ven los productos reales.

## Qué cambió (vs. el sitio actual)

| Área | Antes | Ahora |
|---|---|---|
| Banner | `…$2800$…` (errata) | `…$2,800…` corregido |
| "All Caps in Stock" | Placeholders "$19.99" | **Best sellers + catálogo real (23)** con precios reales |
| Tarjetas | Foto fija | **Hover a 2.ª foto**, badge, quick-add, aspecto 1:1 |
| Ficha | Solo título/precio/2 fotos | **Descripción**, galería con zoom, talla/ajuste, acordeones, relacionados, sticky-buy móvil, urgencia, Product schema |
| Home | Hero + tagline + placeholders + newsletter | Hero potente, **barra de confianza**, best sellers, **declaración de marca**, **lookbook**, social IG/TikTok, newsletter |
| Contenido | — | Páginas reales: **Nosotros, FAQ, Contacto, Guía de tallas** (HTML navegable) |
| Navegación | Inicio/Catálogo/Contacto | Header sticky + menú móvil + **carrito-drawer**, mismo en todas las páginas |
| Conversión | — | Quick-add al carrito, **testimonios/UGC**, marquee de marca, badge “Agotado” |
| SEO/A11y | Básico | Meta + OG + Product **y FAQ** JSON-LD, alt text, foco visible, navegación por teclado |

## Llevarlo a producción

Ver [`shopify/INSTALL.md`](shopify/INSTALL.md). Resumen: **duplica el tema**, aplica los arreglos
sin código (banner, colección real, hover, descripciones), añade las 3 secciones aditivas y, si quieres,
el polish CSS. **No publicar sin confirmación del dueño.**

## ⚠️ Productos que requieren fotografía real

Todos los modelos usan sus fotos reales **menos uno**:

- **LA After Dark "31 Hats"** (`/products/la-after-dark-31-hats`) — la tienda **solo tiene 1 imagen**.
  Como 2.ª foto (hover) se puso una imagen **referencial libre de Pexels** de una gorra negra coherente,
  marcada en la tarjeta como **“Foto referencial”** (`assets/images/la-after-dark-2.jpg`).
  **Sigue pendiente** sustituirla por una foto real on-model de la pieza.

> Ninguna imagen de otra marca se hace pasar como producto Chacon: la 2.ª foto de LA After Dark es
> claramente referencial. Crédito: foto libre de **Pexels** (licencia de uso libre, sin atribución obligatoria).

## Notas de honestidad

- Este paquete es un **preview local**; **no** se ha tocado ni publicado la tienda en vivo.
- Las descripciones, FAQ y textos son propuestas de copy en la voz de marca; revísalos/edítalos antes de publicar.
- El "carrito/comprar" del preview enlaza a las fichas reales de Shopify (checkout intacto).
- Las reseñas/testimonios no se inventaron como reales: si se agregan, deben ser UGC verdadero.
