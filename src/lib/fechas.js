// Fechas como texto 'AAAA-MM-DD' en hora local.
// Ojo: new Date('2027-01-12') se interpreta en UTC y en Colombia (UTC-5) cae el día anterior.
// Por eso nunca parseamos con el constructor de texto: usamos año, mes y día por separado.

export const aISO = (fecha) => {
  const a = fecha.getFullYear();
  const m = String(fecha.getMonth() + 1).padStart(2, '0');
  const d = String(fecha.getDate()).padStart(2, '0');
  return `${a}-${m}-${d}`;
};

export const deISO = (iso) => {
  const [a, m, d] = iso.split('-').map(Number);
  return new Date(a, m - 1, d);
};

export const hoyISO = () => aISO(new Date());

export const sumarDias = (iso, dias) => {
  const fecha = deISO(iso);
  fecha.setDate(fecha.getDate() + dias);
  return aISO(fecha);
};

// Noches entre llegada y salida (la salida no cuenta como noche).
export const nochesEntre = (llegada, salida) =>
  Math.round((deISO(salida) - deISO(llegada)) / 86_400_000);

// Días de un mes, con huecos al inicio para que la semana empiece el lunes.
export const diasDelMes = (anio, mes) => {
  const primero = new Date(anio, mes, 1);
  const huecos = (primero.getDay() + 6) % 7;
  const total = new Date(anio, mes + 1, 0).getDate();
  const dias = Array.from({ length: huecos }, () => null);
  for (let d = 1; d <= total; d += 1) dias.push(aISO(new Date(anio, mes, d)));
  return dias;
};

const fmtMes = new Intl.DateTimeFormat('es-CO', { month: 'long', year: 'numeric' });
const fmtLargo = new Intl.DateTimeFormat('es-CO', { weekday: 'long', day: 'numeric', month: 'long' });
const fmtCorto = new Intl.DateTimeFormat('es-CO', { weekday: 'short', day: 'numeric', month: 'short' });

const capitalizar = (texto) => texto.charAt(0).toUpperCase() + texto.slice(1);

export const nombreMes = (anio, mes) => capitalizar(fmtMes.format(new Date(anio, mes, 1)));
export const fechaLarga = (iso) => fmtLargo.format(deISO(iso));
export const fechaCorta = (iso) => capitalizar(fmtCorto.format(deISO(iso)).replace(/\./g, ''));
