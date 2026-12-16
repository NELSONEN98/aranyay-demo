import { useEffect, useRef } from 'react';
import logo from '../assets/img/logo.png';
import logoAirbnb from '../assets/img/airbnb.png';
import { AIRBNB_URL } from '../data/links';
import { SECCIONES } from '../data/secciones';
import IconoMenu from './IconoMenu';

// Menú a pantalla completa con <dialog> nativo: Escape, foco atrapado y capa superior
// los da el navegador.
export default function MenuMovil({ abierto, onCerrar }) {
  const ref = useRef(null);
  const cerrarRef = useRef(null);

  useEffect(() => {
    const dialogo = ref.current;
    if (!dialogo) return;
    if (abierto && !dialogo.open) {
      dialogo.showModal();
      // React no pinta el atributo autofocus, así que el foco lo ponemos a mano.
      cerrarRef.current?.focus();
    }
    if (!abierto && dialogo.open) dialogo.close();
  }, [abierto]);

  // Al cerrar, el navegador devuelve el foco al botón que abrió el menú y eso
  // hace scroll hasta él. Por eso cerramos primero y después vamos a la sección.
  const irA = (evento, id) => {
    evento.preventDefault();
    ref.current?.close();
    const destino = document.getElementById(id);
    if (!destino) return;
    destino.scrollIntoView();
    destino.setAttribute('tabindex', '-1');
    destino.focus({ preventScroll: true });
    history.pushState(null, '', `#${id}`);
  };

  return (
    <dialog ref={ref} id="menu-movil" className="menu-movil" aria-label="Menú" onClose={onCerrar}>
      <div className="menu-movil__in">
        <div className="menu-movil__top">
          <a href="#inicio" onClick={(e) => irA(e, 'inicio')}>
            <img src={logo} alt="Aranyay Reserva Natural, inicio" />
          </a>
          <button
            type="button"
            className="menu-movil__cerrar"
            onClick={onCerrar}
            aria-label="Cerrar menú"
            ref={cerrarRef}
          >
            <IconoMenu cerrar />
          </button>
        </div>
        <nav aria-label="Secciones">
          <ul>
            {SECCIONES.map((s, i) => (
              <li key={s.id} style={{ '--i': i }}>
                <a href={`#${s.id}`} onClick={(e) => irA(e, s.id)}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu-movil__pie">
          <a
            href={AIRBNB_URL}
            target="_blank"
            rel="noreferrer"
            className="boton menu-movil__reservar"
          >
            Reservar en
            <img src={logoAirbnb} alt="Airbnb" />
          </a>
        </div>
      </div>
    </dialog>
  );
}
