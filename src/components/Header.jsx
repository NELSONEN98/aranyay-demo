import { useState } from 'react';
import logo from '../assets/img/logo.png';
import { SECCIONES } from '../data/secciones';
import { useBarraVisible } from '../hooks/useBarraVisible';
import BarraFija from './BarraFija';
import IconoMenu from './IconoMenu';
import MenuMovil from './MenuMovil';

// Logo, nombre y menú. En pantallas de hasta 1200 px se muestra el menú hamburguesa.
// Al bajar aparece la barra fija (BarraFija) y el menú abre a pantalla completa (MenuMovil).
export default function Header() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const barraVisible = useBarraVisible();
  const abrirMenu = () => setMenuAbierto(true);
  const cerrarMenu = () => setMenuAbierto(false);
  return (
    <>
      <header
        style={{
          width: '100%',
          maxWidth: '1280px',
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: '20px clamp(20px, 5vw, 64px) 0',
          display: 'flex',
          flexWrap: 'nowrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px 24px',
          position: 'relative',
          zIndex: '3',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'clamp(12px, 1.6vw, 20px)',
            minWidth: '0',
            color: '#FFFFFF',
          }}
        >
          <a href="#inicio" style={{ display: 'block', lineHeight: '0', flex: 'none' }}>
            <img
              src={logo}
              alt="Aranyay Reserva Natural, inicio"
              className="logo"
              style={{ display: 'block', width: '112px', height: 'auto' }}
            />
          </a>
          <div style={{ minWidth: '0' }}>
            <h1
              className="nombre"
              style={{
                margin: '0',
                fontFamily: "'Averia Serif Libre', serif",
                fontWeight: '400',
                fontSize: '46px',
                lineHeight: '1.02',
                letterSpacing: '-0.01em',
              }}
            >
              Nido del Agua
            </h1>
            <p
              className="lema"
              style={{
                margin: '6px 0 0',
                fontFamily: "'Averia Serif Libre', serif",
                fontSize: '21px',
                lineHeight: '1.2',
              }}
            >
              Refugio en la montaña
            </p>
          </div>
        </div>
        <nav
          className="menu"
          aria-label="Principal"
          style={{
            display: 'flex',
            flex: 'none',
            gap: '0 24px',
            fontSize: '16px',
            fontWeight: '500',
          }}
        >
          {SECCIONES.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              style={{ lineHeight: '44px', color: '#FFFFFF', textDecoration: 'none' }}
            >
              {s.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="burger"
          onClick={abrirMenu}
          aria-label="Abrir menú"
          aria-expanded={menuAbierto}
          aria-controls="menu-movil"
          style={{
            flex: 'none',
            width: '52px',
            height: '52px',
            padding: '0',
            border: '2px solid #12403A',
            borderRadius: '26px',
            background: '#F4F8F5',
            color: '#12403A',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <IconoMenu />
        </button>
      </header>
      <BarraFija
        visible={barraVisible}
        menuAbierto={menuAbierto}
        onAbrirMenu={abrirMenu}
      />
      <MenuMovil abierto={menuAbierto} onCerrar={cerrarMenu} />
    </>
  );
}
