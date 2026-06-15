# Aplicar las mejoras al tema real (Shopify Dawn 15.2)

Tu tienda usa **Dawn 15.2**. Buena noticia: varias mejoras NO necesitan código — son ajustes
del editor de temas. Lo demás son secciones **aditivas** (no rompen nada y se quitan con un clic).

> ⚠️ **No publiques sobre la tienda en vivo sin respaldo.** Trabaja sobre un **duplicado del tema**:
> Shopify Admin → *Tienda online* → *Temas* → *···* → *Duplicar*. Edita el duplicado, previsualiza,
> y solo entonces *Publicar*.

---

## A. Arreglos SIN código (editor de temas) — hazlos primero

1. **Errata del banner `$2800$` → `$2,800`**
   Editor de temas → sección **Barra de anuncios** → edita el texto a:
   `Envío GRATIS en compras desde $2,800 · Envíos a todo México`.

2. **Quitar los productos placeholder ("Ejemplo de nombre", $19.99) de la home**
   Esa sección es un **Featured collection** de Dawn que apunta a una colección vacía/sin asignar
   (por eso muestra ejemplos). Solución:
   - Crea una colección real (p. ej. **"Best sellers"** o usa **"All / Todos"**) y agrégale productos.
   - Editor de temas → esa sección → campo **Colección** → selecciona la colección real.
   - Los placeholders desaparecen y entran tus gorras con precio real.

3. **Hover a la 2.ª imagen en las tarjetas** (ya existe en Dawn)
   Editor de temas → la sección de productos (Featured/Collection) → activa
   **"Mostrar la segunda imagen al pasar el cursor"**.

4. **Mostrar descripción en la ficha de producto**
   La ficha ya soporta descripción; está vacía porque el campo del producto está vacío.
   Admin → *Productos* → cada producto → pega la descripción de
   [`../copy/contenido.md`](../copy/contenido.md) (sección 2). 23 textos listos.

5. **Páginas de contenido** (Sobre nosotros, FAQ, Envíos y cambios, Guía de tallas)
   Admin → *Tienda online* → *Páginas* → *Agregar página*. Pega el copy de `contenido.md`.
   Luego enlázalas en el menú (Admin → *Navegación*) y en el footer.

---

## B. Secciones nuevas (aditivas) — copia estos archivos

Las siguientes secciones añaden lo que Dawn no trae de fábrica. Son autónomas y seguras.

| Archivo | Qué agrega |
|---|---|
| `sections/chacon-trust-bar.liquid` | Barra de confianza (envío gratis · pago seguro · cobertura) |
| `sections/chacon-brand-statement.liquid` | Bloque oscuro con el manifiesto 31 Hats |
| `sections/chacon-lookbook.liquid` | Tira tipo lookbook con scroll horizontal |

**Cómo instalarlas (2 opciones):**

- **Shopify CLI (recomendado):**
  ```bash
  shopify theme pull            # baja el tema a tu equipo
  # copia los .liquid a la carpeta sections/ del tema
  shopify theme dev             # previsualiza en localhost
  shopify theme push            # sube cuando estés conforme (al DUPLICADO)
  ```
- **Sin CLI (desde el navegador):**
  Admin → *Temas* → *···* → *Editar código* → carpeta **Sections** → *Agregar una nueva sección* →
  ponle el mismo nombre (p. ej. `chacon-trust-bar`) → pega el contenido del archivo → *Guardar*.

Después, en el **editor de temas**: *Añadir sección* → busca **"Chacon · …"** y colócala en la home
(sugerido: Barra de confianza bajo el hero, Declaración de marca a media página, Lookbook antes del footer).

---

## C. Polish CSS opcional (`assets/chacon.css`)

Toques ligeros de tipografía/hover sobre la estética actual. Opcional y reversible.

1. Sube `assets/chacon.css` a la carpeta **Assets** del tema.
2. *Editar código* → `layout/theme.liquid` → justo antes de `</head>` agrega:
   ```liquid
   {{ 'chacon.css' | asset_url | stylesheet_tag }}
   ```
3. Si algo no te gusta, borra esa línea: nada más se ve afectado.

---

## D. SEO y datos estructurados

- Dawn ya incluye **Product schema** (JSON-LD). Para que salga completo, llena en cada producto:
  descripción, precio, disponibilidad e imágenes (pasos A.4).
- Admin → *Productos* / *Colecciones* → **Vista previa en buscadores** → escribe meta título y meta
  descripción reales (usa el copy de `contenido.md`).
- Sube una imagen de **Open Graph** en *Preferencias* (la del hero funciona).

---

## Orden sugerido
1. Duplica el tema.  2. Haz los arreglos sin código (sección A).  3. Carga las 3 secciones nuevas (B).
4. (Opcional) Polish CSS (C).  5. Llena SEO (D).  6. Previsualiza en móvil.  7. Publica cuando el dueño confirme.
