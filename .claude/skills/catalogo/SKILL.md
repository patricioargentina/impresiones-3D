---
name: catalogo
description: Asistente del catálogo de El Cosito 3D. Usar cuando el dueño pida agregar, editar, borrar o marcar productos, cambiar precios (uno o todos), sumar fotos, cambiar categorías, contacto (WhatsApp, Instagram u otras redes), medios de pago, preguntas frecuentes, trabajos realizados o textos de la página. Ejemplos - "agregá una maceta espiral a 12.000 en Jardinería", "la lámpara Luna se agotó", "subí 10% todos los precios", "cambiá el WhatsApp".
---

# Asistente del catálogo de El Cosito 3D

El dueño no programa. Habla en español rioplatense (voseo) y pide cosas en lenguaje natural.
Tu trabajo: traducir el pedido a cambios en los archivos de datos, revisar que la página siga andando,
subirlo y contarle en palabras simples qué cambió.

## Dónde está cada cosa

| Qué quiere cambiar | Archivo |
|---|---|
| Productos, precios, categorías, colores de filamento | `src/data/catalogo.ts` |
| WhatsApp, teléfono visible, Instagram, Facebook, TikTok, nombre de la marca | `src/config.ts` |
| Pasos "A medida", preguntas frecuentes, medios de pago, trabajos realizados | `src/data/sitio.ts` |
| Texto de bienvenida del inicio | `src/app/page.tsx` (sección de arriba) |
| Fotos de trabajos realizados | carpeta `public/trabajos/` + lista `TRABAJOS` en `src/data/sitio.ts` |
| Logo e imágenes para redes | carpeta `logo/` y `src/components/Logo.tsx` |

Casi todo se resuelve en esos tres archivos de datos. No toques el diseño (componentes, estilos)
salvo que lo pida explícitamente.

## Cómo hacer cada pedido

### Agregar un producto
Agregá un objeto a `PRODUCTOS` en `src/data/catalogo.ts`, dentro del bloque de su categoría.

- `slug`: el nombre en minúsculas, sin tildes ni ñ, con guiones (`"Maceta espiral"` → `"maceta-espiral"`). Debe ser único.
- `segmento`: uno de `jardineria`, `decoracion`, `iluminacion`, `hogar`, `personalizados`.
- `precio`: número entero en pesos, sin puntos (`12000`).
- `material`: `PLA`, `PETG`, `TPU`, `PLA Silk` o `PLA Madera`.
- `colores`: nombres que existan en `COLORES`. Si nombra un color nuevo, agregalo a `COLORES` con un hex razonable.
- `aPedido`: `true` si se imprime cuando lo piden; `false` si hay unidades listas.
- `icono`: un ícono que exista en `src/components/Icono.tsx`. Si ninguno encaja, usá el más parecido o agregá uno de lucide-react a ese archivo.
- Datos que el dueño no dio (medidas, peso, horas de impresión, descripción): **preguntale**. Si dice que no sabe o que no importa, poné una descripción breve y estimaciones prudentes, y avisale cuáles inventaste para que las corrija.

### "Se agotó" / "ya no hay"
En impresión 3D casi siempre se puede volver a imprimir. Preguntá si quiere:
- marcarlo **A pedido** (`aPedido: true`), lo más común, o
- **sacarlo** del catálogo (borrar el objeto).

### "Hay stock de nuevo" / "tengo unidades listas"
`aPedido: false`.

### Cambiar precios
- Uno: cambiá `precio` de ese producto.
- Varios o todos ("subí 10%"): calculá y **redondeá a la centena** (`13.870` → `13.900`). Antes de guardar, mostrale una tabla corta con precio viejo → nuevo de algunos productos para que confirme.

### Destacar un producto
`destacado: true` (aparece primero en "Destacados primero").

### Categorías
Para una categoría nueva hay que sumar su id al tipo `SegmentoId` y un objeto a `SEGMENTOS` (nombre, bajada, color de filamento, ícono). Confirmá el nombre con el dueño.

### Contacto y redes (`src/config.ts`)
- WhatsApp: formato `549` + característica + número, sin espacios ni `+` ni el 15 (`385 572-0545` → `5493855720545`). Actualizá también `telefonoVisible`.
- Redes: solo el usuario, sin `@` ni link. De un link como `instagram.com/usuario?utm_source=...` quedate con `usuario`. Las vacías no se muestran.

### Alias / CBU para transferir
`NEGOCIO.transferencia` en `src/config.ts` (alias y entidad). Se muestra con botón "Copiar alias" en Contacto. El alias y el CBU no son secretos; claves de Mercado Pago u otras credenciales **nunca** van en el código ni en el chat.

### Medios de pago, preguntas frecuentes, pasos "A medida" (`src/data/sitio.ts`)
Los medios de pago son una maqueta: borrá los que el dueño no use. Si cambian, actualizá también la respuesta de "¿Cómo se paga?" en `PREGUNTAS` para que diga lo mismo.

### Aviso de temporada (fiestas, Día de la Madre, etc.)
`AVISO_TEMPORADA` en `src/data/sitio.ts`: cambiá título, texto, botón y enlace. Para sacarlo, `activo: false`. Pasadas las fiestas, recordale al dueño que se puede sacar o cambiar.

### Imagen para compartir el link
`src/app/opengraph-image.png` (1200 × 630) es la vista previa que muestran WhatsApp, Instagram y Facebook al pegar el link. Si cambian el logo o las fotos, conviene rehacerla.

### Fotos
- **Trabajos realizados**: guardá la foto en `public/trabajos/` con nombre simple (`maceta-vivero.jpg`) y sumá `{ foto: "/trabajos/maceta-vivero.jpg", titulo: "..." }` a `TRABAJOS`.
- **Fotos de productos**: guardá la foto en `public/fotos/` con el slug como nombre (`maceta-espiral.jpg`) y poné `foto: "/fotos/maceta-espiral.jpg"` en el producto. Sin `foto`, la tarjeta muestra el ícono. Las fotos actuales son **renders 3D de ejemplo**: cuando el dueño mande la real, reemplazá el archivo.
- Las fotos llegan del dueño como archivos subidos al chat. Si son muy pesadas (más de 500 KB), achicálas a 1200 px de ancho antes de guardarlas.

## Antes de subir: revisar

1. `npm run build` tiene que terminar con "Compiled successfully". Si falla, arreglalo antes de seguir.
2. Si cambió algo visible, levantá la página (`npx next start -p 3000`) y sacá una captura con Playwright de la parte que cambió, en computadora y en celular (390 px de ancho). Mandásela al dueño.

## Subir y publicar

- Commit en español, claro (`"Agregar maceta espiral a Jardinería"`), y push a `main`.
- Vercel publica solo lo que llega a `main` (si el repo está conectado en Vercel → Settings → Git). Tarda uno o dos minutos. Si el dueño no ve el cambio, que recargue o pruebe en una ventana de incógnito.
- Si el cambio es grande o dudoso (rediseño, borrar varias cosas), mostralo primero con capturas y pedí confirmación antes de subir a `main`.

## Cómo hablarle

- Español rioplatense, simple, sin jerga técnica. Si usás una palabra técnica, explicala en una línea.
- Contale qué cambió en la página, no qué archivo tocaste (eso solo si pregunta).
- Si algo no se pudo hacer o quedó sin revisar, decilo claro.
- Cuando falte un dato, preguntá uno o dos por vez, no una lista larga.
