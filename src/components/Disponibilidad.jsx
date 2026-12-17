import { useEffect, useRef, useState } from 'react';
import logoAirbnb from '../assets/img/airbnb.png';
import { DATOS_DE_PRUEBA, obtenerNochesOcupadas } from '../data/disponibilidad';
import { AIRBNB_URL, airbnbConFechas } from '../data/links';
import { fechaCorta, nochesEntre } from '../lib/fechas';
import Calendario from './Calendario';
import IconoMenu from './IconoMenu';

// Chip del Hero que abre el calendario de disponibilidad.
// En el celular es un panel que sube desde abajo; desde tablet, una ventana centrada.
export default function Disponibilidad() {
  const ref = useRef(null);
  const cerrarRef = useRef(null);
  const [abierto, setAbierto] = useState(false);
  const [ocupadas, setOcupadas] = useState(null);
  const [error, setError] = useState(false);
  const [rango, setRango] = useState({ llegada: null, salida: null });

  useEffect(() => {
    const dialogo = ref.current;
    if (!dialogo) return;
    if (abierto && !dialogo.open) {
      dialogo.showModal();
      cerrarRef.current?.focus();
    }
    if (!abierto && dialogo.open) dialogo.close();
  }, [abierto]);

  // Los datos se piden la primera vez que se abre, no al cargar la página.
  useEffect(() => {
    if (!abierto || ocupadas) return;
    let vigente = true;
    obtenerNochesOcupadas()
      .then((noches) => vigente && setOcupadas(noches))
      .catch(() => vigente && setError(true));
    return () => {
      vigente = false;
    };
  }, [abierto, ocupadas]);

  const { llegada, salida } = rango;
  const noches = llegada && salida ? nochesEntre(llegada, salida) : 0;

  // Clic en el fondo oscuro (fuera del panel) cierra.
  const alHacerClic = (e) => {
    if (e.target === ref.current) setAbierto(false);
  };

  return (
    <>
      <button
        type="button"
        className="chip-fechas"
        onClick={() => setAbierto(true)}
        aria-haspopup="dialog"
        aria-controls="disponibilidad"
      >
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
          <path d="M3.5 10h17M8 3v4M16 3v4" />
        </svg>
        Ver fechas disponibles
      </button>

      <dialog
        ref={ref}
        id="disponibilidad"
        className="sheet"
        aria-labelledby="disponibilidad-titulo"
        onClose={() => setAbierto(false)}
        onClick={alHacerClic}
      >
        <div className="sheet__in">
          <span className="sheet__asa" aria-hidden="true" />
          <div className="sheet__cabecera">
            <div>
              <h2 id="disponibilidad-titulo" className="sheet__titulo">
                Fechas disponibles
              </h2>
              <p className="sheet__ayuda">
                {!llegada && 'Elijan el día de llegada.'}
                {llegada && !salida && 'Ahora el día de salida.'}
                {llegada && salida && `${noches} ${noches === 1 ? 'noche' : 'noches'} en el nido.`}
              </p>
            </div>
            <button
              type="button"
              ref={cerrarRef}
              className="sheet__cerrar"
              onClick={() => setAbierto(false)}
              aria-label="Cerrar calendario"
            >
              <IconoMenu cerrar size={22} />
            </button>
          </div>

          {DATOS_DE_PRUEBA && (
            <p className="sheet__aviso">Fechas de ejemplo: todavía no está conectado a Airbnb.</p>
          )}

          {error && (
            <p className="sheet__estado">
              No pudimos cargar la disponibilidad.{' '}
              <a href={AIRBNB_URL} target="_blank" rel="noreferrer">
                Mírenla en Airbnb
              </a>
              .
            </p>
          )}
          {!error && !ocupadas && <p className="sheet__estado">Cargando fechas…</p>}
          {ocupadas && (
            <Calendario
              ocupadas={ocupadas}
              llegada={llegada}
              salida={salida}
              onCambiar={(l, s) => setRango({ llegada: l, salida: s })}
            />
          )}

          <ul className="sheet__leyenda" aria-label="Leyenda">
            <li>
              <span className="punto punto--libre" /> Disponible
            </li>
            <li>
              <span className="punto punto--ocupado" /> Ocupado
            </li>
            <li>
              <span className="punto punto--elegido" /> Su estadía
            </li>
          </ul>

          <div className="sheet__pie">
            <div className="sheet__resumen" aria-live="polite">
              <span>
                <small>Llegada</small>
                {llegada ? fechaCorta(llegada) : '—'}
              </span>
              <span>
                <small>Salida</small>
                {salida ? fechaCorta(salida) : '—'}
              </span>
              {llegada && (
                <button
                  type="button"
                  className="sheet__limpiar"
                  onClick={() => setRango({ llegada: null, salida: null })}
                >
                  Borrar
                </button>
              )}
            </div>
            <a
              href={llegada && salida ? airbnbConFechas(llegada, salida) : AIRBNB_URL}
              target="_blank"
              rel="noreferrer"
              className="boton sheet__reservar"
            >
              Reservar en
              <img src={logoAirbnb} alt="Airbnb" />
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
