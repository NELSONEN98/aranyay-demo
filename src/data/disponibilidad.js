import { hoyISO, sumarDias } from '../lib/fechas';

// Mientras sea true, el calendario avisa que las fechas son de ejemplo.
export const DATOS_DE_PRUEBA = true;

// Devuelve las noches ocupadas como un Set de 'AAAA-MM-DD'.
// Una noche ocupada es la que empieza ese día (el huésped que llega ese día duerme ahí).
//
// Para conectarlo a Airbnb: crear una función de Netlify que lea el iCal del anuncio
// (link guardado como variable de entorno) y reemplazar el cuerpo de esta función por:
//   const res = await fetch('/.netlify/functions/disponibilidad');
//   return new Set(await res.json());
export async function obtenerNochesOcupadas() {
  // Reservas inventadas, relativas a hoy, para que la demo siempre se vea realista.
  const reservas = [
    [2, 5],
    [9, 11],
    [16, 21],
    [27, 29],
    [34, 38],
    [46, 49],
    [55, 60],
  ];
  const hoy = hoyISO();
  const noches = new Set();
  for (const [desde, hasta] of reservas) {
    for (let d = desde; d < hasta; d += 1) noches.add(sumarDias(hoy, d));
  }
  await new Promise((r) => setTimeout(r, 350));
  return noches;
}
