# Guía rápida para el equipo — Sanity Studio

Esta guía explica cómo administrar el catálogo, los precios, la disponibilidad y los proyectos de labor social desde el panel de **Sanity Studio** (interfaz en español).

> **Importante sobre tiempos de actualización:** La tienda pública es un sitio web estático de carga rápida. Cuando haces clic en **Publicar** en Sanity Studio, el sistema dispara una reconstrucción automática del sitio. Los cambios normalmente tardan entre **1 y 3 minutos** en verse reflejados en la página pública. Nunca prometas inventario instantáneo o en tiempo real.

---

## 1. Organización del panel

Al ingresar con tu cuenta autorizada verás cuatro secciones principales:

- **Tienda:** Productos, Colecciones, Categorías de prendas y Guías de tallas.
- **Taller:** Servicios del taller textil y asesorías deportivas.
- **La barra y proyectos:** Página institucional y Proyectos de labor social.
- **Configuración:** Configuración general del sitio (marca, WhatsApp, redes, anuncio superior), Portada (Inicio), Preguntas frecuentes y Políticas.

---

## 2. Cómo crear un producto nuevo

1. Entra a **Tienda → Productos** y presiona el botón **Crear nuevo** (`+`).
2. Completa los campos básicos:
   - **ID estable del producto:** código corto en minúsculas y guiones (ej. `cam-tribuna-2026`). **No lo modifiques después de publicar.**
   - **Nombre del producto** y presiona **Generar** en **Slug (URL)**.
   - **Resumen corto** (aparece en la tarjeta del catálogo) y **Descripción completa**.
   - **Categoría** (tipo de prenda) y **Colecciones donde aparece** (un producto puede estar en *Tienda de la Barra* y *Zona Auriverde* al mismo tiempo sin duplicarlo).
   - **Sinónimos locales de búsqueda:** agrega palabras que usan los clientes en Cartagena (por ejemplo `suéter` para camisetas casuales, `piluso` para bucket hats, `esqueleto` para musculosas).
3. Sube al menos una fotografía en **Galería de imágenes** y llena siempre el **Texto alternativo** describiendo brevemente la prenda.
4. En **Origen del contenido**, selecciona **Verificado (apto para producción)** cuando los datos y fotos sean reales y aprobados.
5. Presiona **Publicar**.

---

## 3. Cómo definir variantes reales (tallas, colores y precios)

El sistema modela **combinaciones reales**: si una camiseta verde existe solo en M y L, y la negra solo en S, crea únicamente esas 3 variantes. La tienda bloqueará automáticamente combinaciones que no existan.

Dentro del producto, baja hasta **Variantes reales (color + talla)** y agrega cada combinación:
- **ID estable de variante:** único por variante (ej. `v-cam26-vd-m`). No dependas del orden.
- **Referencia / SKU:** código interno fácil de leer en WhatsApp.
- **Color** (y código hexadecimal opcional para el círculo de muestra) y **Talla o medida**.
- **Precio específico en COP (opcional):** solo llénalo si esa talla o medida cuesta distinto al precio base (por ejemplo, banderas de distintos tamaños).
- **Disponibilidad manual:** elige entre:
  - `Disponible`
  - `Bajo pedido` (puedes añadir una nota de tiempo estimado)
  - `Agotado`

### Modalidades de precio del producto
- **Precio fijo (COP):** todas las variantes valen el **Precio base** (entero sin puntos ni decimales, ej. `78000`).
- **Desde:** cuando hay variantes con distintos precios. La tienda calcula automáticamente el valor mínimo entre las opciones actualmente ofrecidas.
- **Solo bajo cotización:** para trabajos a medida (como trapos de frente). La tienda muestra **“Cotizar”** y nunca `$0`.

---

## 4. Cómo actualizar precios y disponibilidad

1. Abre el producto en **Tienda → Productos**.
2. Para cambiar el precio general, edita **Precio base en COP** (sin signos `$` ni puntos). Si una variante tenía precio propio, actualízalo dentro de esa variante.
3. Para marcar una talla como agotada:
   - Abre esa variante específica y cambia **Disponibilidad manual** a **Agotado**.
   - Si **todas** las variantes se agotaron, cambia también la **Disponibilidad general manual** del producto a **Agotado**.
4. Presiona **Publicar** y espera 1–3 minutos para confirmar el cambio en el sitio web.

---

## 5. Cómo organizar los productos destacados en la portada

1. Abre el producto que deseas destacar.
2. Activa la casilla **Destacar en portada**.
3. Asigna un número en **Orden entre destacados** (`1` aparece primero, `2` segundo, etc.).
4. La portada muestra hasta **8 productos destacados** en ese orden.

---

## 6. Cómo publicar un proyecto de labor social

1. Entra a **La barra y proyectos → Proyectos de labor social** y crea un documento nuevo.
2. Llena **Nombre del proyecto**, genera el **Slug**, selecciona el **Estado** (*En curso*, *Realizado* o *Planeado*), periodo, ubicación general (barrio o zona), resumen y párrafos de la historia.
3. Agrega únicamente **fotografías reales aprobadas** con texto alternativo y pie de foto.
4. Incluye **Resultados aprobados y comprobables** solo si han sido verificados por la organización.
5. Marca **Origen del contenido = Verificado** y presiona **Publicar**.

---

## 7. Nota sobre el idioma de Sanity Studio

Se configuró el paquete oficial `@sanity/locale-es-es` junto con etiquetas, validaciones y menús personalizados en español. Si en futuras actualizaciones de Sanity algún mensaje técnico interno del proveedor aparece temporalmente en inglés, no afecta en absoluto a la tienda pública (que es 100% en español colombiano).
