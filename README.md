# HereYouTravel

Web de ejemplo de 404studios para agencias de viajes. Los viajes, los precios, las opiniones y los datos de contacto son de muestra.

**Demo:** https://here-you-travel.vercel.app · **Ficha:** https://www.404studios.es/casos-de-exito/here-you-travel

## Qué enseña

- Catálogo de seis viajes que se filtra por destino, tipo, presupuesto y duración. Los filtros quedan en la dirección, así que se puede compartir la búsqueda.
- Cotizador en la misma página: viaje, mes, viajeros y hotel cambian el precio al momento, y desde ahí se pide el itinerario con dos datos.
- Página de cada viaje con el día a día, lo que incluye y su cotizador.
- Cuatro formas de viajar (en grupo, de lujo, bodas y reunificación familiar), blog y contacto.

## Stack

Vite, React 18, TypeScript estricto, Tailwind CSS y React Router. `src/lib/leads.ts` y `firestore.rules` guardan los contactos en Firestore; la demo no lo usa.

## Cómo ejecutarlo

```bash
npm install
npm run dev      # desarrollo
npm run build    # tipos + build en dist/
npm test         # filtros, precio y validación
npm run lint
```

## Adaptarla a un cliente

1. `src/lib/demo.ts`: `IS_DEMO = false`. Desaparece el aviso, los enlaces de contacto funcionan y los formularios guardan en Firestore.
2. `src/data/`: contacto, viajes, experiencias, opiniones y artículos. Las fotos van en `public/fotos/` y sus medidas en `src/data/photos.ts`.
3. `src/lib/trips.ts`: recargos de temporada y de hotel del cotizador.
4. `index.html`: quitar `noindex` y poner el dominio en `og:image`.
5. `src/data/home.ts` y `src/pages/legal/Notice.tsx`: opiniones reales, y el aviso legal y la política de privacidad del cliente.
6. Rellenar `.env` con los valores de `.env.example` y desplegar `firestore.rules`.
