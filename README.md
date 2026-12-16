# Aranyay – Nido del Agua

Landing en React (Vite + React Router).

## Empezar

Necesitas Node.js 20.19 o superior (o 22.12 en adelante).

```bash
npm install
npm run dev      # desarrollo en http://localhost:5173
npm run build    # genera la versión final en dist/
npm run preview  # revisa esa versión en tu equipo
```

## Rutas

| Ruta | Pantalla |
|---|---|
| `/` | Landing |
| `/pinturas` | Pinturas completas |
| `/escribir` | Pantalla para escribir el blog (prototipo) |

## Dónde está cada cosa

- `src/components/`: una sección por archivo (Header, Hero, Nido, Reserva, Conservacion, Cafe, Cuaderno, Pinturas, Anfitrionas, Footer).
- `src/pages/`: las tres pantallas.
- `src/data/entradas.js`: textos del blog.
- `src/data/pinturas.js`: obras, con su ficha y su foto.
- `src/assets/img/`: fotos y logos.
- `src/assets/deco/`: vegetación decorativa en SVG.
- `src/styles/global.css`: estilos generales y ajustes para celular y tableta.

Los estilos de cada elemento están en línea, tal como salieron del diseño.

## Pendiente antes de publicar

- **Botones sin acción:** «Reservar en Airbnb» (Hero, Header, Footer), «Escribir por WhatsApp» (Hero, Footer) y «Pedir café» (Cafe). Para activarlos, cambia cada `<button type="button">` por un enlace:
  - Airbnb: `<a href="URL_DEL_ANUNCIO" target="_blank" rel="noreferrer">`
  - WhatsApp: `<a href="https://wa.me/57XXXXXXXXXX?text=Hola" target="_blank" rel="noreferrer">`
  - Conserva el mismo `style` y añade `textDecoration: 'none'`.
- **Blog:** `/escribir` no guarda nada ni pide contraseña. Conéctala a un CMS o API con acceso privado, o quita la ruta de `App.jsx` y el botón de `Cuaderno.jsx`.
- **Textos del blog:** son de ejemplo. Makalen y Clara deben aprobarlos o cambiarlos.
- **Pinturas:** faltan las fotos y las fichas, en `pinturas.js`.
- **Créditos:** completa los de las fotos de animales en `Conservacion.jsx` y confirma los permisos de uso.

## Publicar

`public/_redirects` (Netlify) y `vercel.json` (Vercel) ya están incluidos para que las rutas funcionen al recargar.
