import { createPortal } from 'react-dom';
import logo from '../assets/img/logo.png';
import logoAirbnb from '../assets/img/airbnb.png';
import { AIRBNB_URL } from '../data/links';
import { SECCIONES } from '../data/secciones';
import IconoMenu from './IconoMenu';

// Barra compacta fija arriba. Se monta en <body> con un portal para no quedar
// atrapada en el contexto de apilamiento del Hero.
export default function BarraFija({ visible, menuAbierto, onAbrirMenu }) {
  return createPortal(
    <div className={visible ? 'barra barra--visible' : 'barra'} inert={!visible}>
      <div className="barra__in">
        <a href="#inicio" className="barra__marca">
          <img src={logo} alt="Aranyay Reserva Natural, inicio" />
          <span className="barra__nombre">Nido del Agua</span>
        </a>
        <nav className="barra__links" aria-label="Secciones">
          {SECCIONES.map((s) => (
            <a key={s.id} href={`#${s.id}`}>
              {s.label}
            </a>
          ))}
        </nav>
        <a href={AIRBNB_URL} target="_blank" rel="noreferrer" className="boton barra__reservar">
          Reservar en
          <img src={logoAirbnb} alt="Airbnb" />
        </a>
        <button
          type="button"
          className="burger barra__burger"
          onClick={onAbrirMenu}
          aria-label="Abrir menú"
          aria-expanded={menuAbierto}
          aria-controls="menu-movil"
        >
          <IconoMenu size={22} />
        </button>
      </div>
    </div>,
    document.body,
  );
}
