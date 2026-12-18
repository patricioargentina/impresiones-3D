# El Cosito 3D: catálogo web

Catálogo de productos impresos en 3D de **El Cosito 3D** (Argentina): polirrubro y trabajos a medida.
Los clientes ven los productos y consultan o compran por WhatsApp. No hay carrito ni pagos online.

## Con quién trabajás

El dueño no programa. Explicale todo en español rioplatense (voseo), simple y paso a paso,
y mostrale capturas de lo que cambió. Para pedidos sobre productos, precios, contacto, pagos o fotos,
usá la skill `catalogo` (`.claude/skills/catalogo/SKILL.md`).

## Datos del negocio

- Marca: El Cosito 3D
- WhatsApp: 385 572-0545 (`5493855720545`)
- Instagram: @elcositoimpresiones3d
- Alias para transferir: ELCOSITOIMPRESIONES (Naranja X), en `src/config.ts` → `transferencia`. Titular: Coronel Castellani Patricio Hernan.
- Medios de pago y respuestas de envíos: **maqueta**, el dueño todavía no confirmó los reales.
- Los 23 productos son **de ejemplo**: el dueño todavía no pasó los suyos. Sus fotos (`public/fotos/`) son renders 3D de ejemplo, no fotos reales.

## Proyecto

- Next.js 15 (App Router) + Tailwind 4 + TypeScript. Página 100 % estática, sin base de datos.
- Datos: `src/data/catalogo.ts` (productos), `src/data/sitio.ts` (secciones), `src/config.ts` (contacto).
- Fuentes desde npm (`@fontsource/*`), no desde Google Fonts: el entorno de build no siempre llega a Google.
- Colores: tokens en `src/app/globals.css` (naranja filamento, grafito; verde = listo para entregar, azul = a pedido). Siempre en modo oscuro, a pedido del dueño (las fotos de productos tienen fondo grafito `#2f3237`).
- Logo: boquilla + hilo que escribe "El Cosito 3D" en Pacifico (`src/components/Logo.tsx`). Ícono de perfil y pestaña: "C" con "3D" (`logo/`, `src/app/icon.png`).

## Comandos

```bash
npm install
npm run dev      # desarrollo en http://localhost:3000
npm run build    # revisar antes de subir
```

## Publicación

Repo `patricioargentina/impresiones-3D`, rama `main`. Vercel publica `main` automáticamente
si el repo está conectado en Vercel → Settings → Git.
