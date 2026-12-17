import { useState } from 'react';
import { diasDelMes, fechaLarga, hoyISO, nombreMes, sumarDias } from '../lib/fechas';

const DIAS_SEMANA = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

// Calendario de rango (llegada → salida). Muestra 1 mes en el celular y 2 desde tablet
// (el segundo se oculta por CSS).
// `ocupadas`: Set de noches ocupadas. El día de salida puede ser una noche ocupada,
// porque el huésped se va esa mañana.
export default function Calendario({ ocupadas, llegada, salida, onCambiar }) {
  const hoy = hoyISO();
  const [base, setBase] = useState(() => {
    const d = new Date();
    return { anio: d.getFullYear(), mes: d.getMonth() };
  });
  const [hover, setHover] = useState(null);

  const eligiendoSalida = Boolean(llegada && !salida);
  const nocheLibre = (iso) => iso >= hoy && !ocupadas.has(iso);

  // Una salida es válida si todas las noches desde la llegada hasta la víspera están libres.
  const salidaValida = (iso) => {
    if (!llegada || iso <= llegada) return false;
    for (let d = llegada; d < iso; d = sumarDias(d, 1)) if (ocupadas.has(d)) return false;
    return true;
  };

  const seleccionable = (iso) =>
    eligiendoSalida ? salidaValida(iso) || (iso <= llegada && nocheLibre(iso)) : nocheLibre(iso);

  const elegir = (iso) => {
    if (eligiendoSalida && salidaValida(iso)) onCambiar(llegada, iso);
    else onCambiar(iso, null);
  };

  // Rango a pintar: el elegido o, mientras se elige la salida, el que se previsualiza con el mouse.
  const finRango = salida ?? (eligiendoSalida && hover && salidaValida(hover) ? hover : null);

  const moverMes = (paso) =>
    setBase(({ anio, mes }) => {
      const d = new Date(anio, mes + paso, 1);
      return { anio: d.getFullYear(), mes: d.getMonth() };
    });

  const mesActual = new Date().getFullYear() * 12 + new Date().getMonth();
  const puedeVolver = base.anio * 12 + base.mes > mesActual;

  const meses = [0, 1].map((paso) => {
    const d = new Date(base.anio, base.mes + paso, 1);
    return { anio: d.getFullYear(), mes: d.getMonth() };
  });

  return (
    <div className="cal">
      <div className="cal__nav">
        <button
          type="button"
          className="cal__flecha"
          onClick={() => moverMes(-1)}
          disabled={!puedeVolver}
          aria-label="Mes anterior"
        >
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </button>
        <button
          type="button"
          className="cal__flecha"
          onClick={() => moverMes(1)}
          aria-label="Mes siguiente"
        >
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>
      </div>
      <div className="cal__meses">
        {meses.map(({ anio, mes }, i) => (
          <div key={`${anio}-${mes}`} className={i === 1 ? 'cal__mes cal__mes--segundo' : 'cal__mes'}>
            <h3 className="cal__titulo" aria-live={i === 0 ? 'polite' : undefined}>
              {nombreMes(anio, mes)}
            </h3>
            <div className="cal__grilla" role="group" aria-label={nombreMes(anio, mes)}>
              {DIAS_SEMANA.map((d, j) => (
                <span key={j} className="cal__dia-semana" aria-hidden="true">
                  {d}
                </span>
              ))}
              {diasDelMes(anio, mes).map((iso, j) => {
                if (!iso) return <span key={`h${j}`} />;
                const pasado = iso < hoy;
                const ocupado = !pasado && ocupadas.has(iso);
                const activo = seleccionable(iso);
                const esInicio = iso === llegada;
                const esFin = iso === finRango;
                const enRango = llegada && finRango && iso > llegada && iso < finRango;
                const clases = ['cal__dia'];
                if (pasado) clases.push('cal__dia--pasado');
                if (ocupado && !activo) clases.push('cal__dia--ocupado');
                if (enRango) clases.push('cal__dia--rango');
                if (esInicio) clases.push('cal__dia--inicio');
                if (esFin) clases.push('cal__dia--fin');
                if (esInicio && finRango) clases.push('cal__dia--con-rango');
                if (iso === hoy) clases.push('cal__dia--hoy');
                const estado = ocupado ? 'ocupado' : pasado ? 'no disponible' : 'disponible';
                return (
                  <button
                    key={iso}
                    type="button"
                    className={clases.join(' ')}
                    disabled={!activo}
                    aria-pressed={esInicio || esFin}
                    aria-label={`${fechaLarga(iso)}, ${estado}`}
                    onClick={() => elegir(iso)}
                    onMouseEnter={() => setHover(iso)}
                    onMouseLeave={() => setHover(null)}
                  >
                    {Number(iso.slice(8))}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
