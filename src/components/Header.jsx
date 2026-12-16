import { useState } from 'react';
import logo from '../assets/img/logo.png';
import logoAirbnb from '../assets/img/airbnb.png';
import { AIRBNB_URL } from '../data/links';

// Logo, nombre y menú. En pantallas de hasta 1200 px se muestra el menú hamburguesa.
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuClosed = !menuOpen;
  const menuLabel = menuOpen ? 'Cerrar menú' : 'Abrir menú';
  const toggleMenu = () => setMenuOpen((abierto) => !abierto);
  const closeMenu = () => setMenuOpen(false);
  return (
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
        <a href="#nido" style={{ lineHeight: '44px', color: '#FFFFFF', textDecoration: 'none' }}>
          El nido
        </a>
        <a href="#reserva" style={{ lineHeight: '44px', color: '#FFFFFF', textDecoration: 'none' }}>
          La reserva
        </a>
        <a
          href="#conservacion"
          style={{ lineHeight: '44px', color: '#FFFFFF', textDecoration: 'none' }}
        >
          Conservación
        </a>
        <a href="#cafe" style={{ lineHeight: '44px', color: '#FFFFFF', textDecoration: 'none' }}>
          Café
        </a>
        <a
          href="#cuaderno"
          style={{ lineHeight: '44px', color: '#FFFFFF', textDecoration: 'none' }}
        >
          Cuaderno
        </a>
        <a
          href="#pinturas"
          style={{ lineHeight: '44px', color: '#FFFFFF', textDecoration: 'none' }}
        >
          Pinturas
        </a>
        <a
          href="#anfitrionas"
          style={{ lineHeight: '44px', color: '#FFFFFF', textDecoration: 'none' }}
        >
          Anfitrionas
        </a>
      </nav>
      <button
        type="button"
        className="burger"
        onClick={toggleMenu}
        aria-label={menuLabel}
        aria-expanded={menuOpen}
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
        <svg
          aria-hidden="true"
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        >
          {menuClosed && (
            <>
              <path d="M4 7H20M4 12H20M4 17H20" />
            </>
          )}
          {menuOpen && (
            <>
              <path d="M6 6L18 18M18 6L6 18" />
            </>
          )}
        </svg>
      </button>
      {menuOpen && (
        <>
          <nav
            className="panel"
            aria-label="Menú"
            style={{
              position: 'absolute',
              top: 'calc(100% + 12px)',
              left: '0',
              right: '0',
              boxSizing: 'border-box',
              padding: '12px clamp(20px, 5vw, 64px) 28px',
              background: '#F6F9F6',
              boxShadow: '0 18px 30px rgba(18, 48, 43, 0.18)',
              flexDirection: 'column',
            }}
          >
            <a
              href="#nido"
              onClick={closeMenu}
              style={{
                display: 'block',
                padding: '12px 0',
                borderBottom: '1px solid #C3D6CF',
                fontFamily: "'Averia Serif Libre', serif",
                fontSize: '24px',
                lineHeight: '1.3',
                textDecoration: 'none',
              }}
            >
              El nido
            </a>
            <a
              href="#reserva"
              onClick={closeMenu}
              style={{
                display: 'block',
                padding: '12px 0',
                borderBottom: '1px solid #C3D6CF',
                fontFamily: "'Averia Serif Libre', serif",
                fontSize: '24px',
                lineHeight: '1.3',
                textDecoration: 'none',
              }}
            >
              La reserva
            </a>
            <a
              href="#conservacion"
              onClick={closeMenu}
              style={{
                display: 'block',
                padding: '12px 0',
                borderBottom: '1px solid #C3D6CF',
                fontFamily: "'Averia Serif Libre', serif",
                fontSize: '24px',
                lineHeight: '1.3',
                textDecoration: 'none',
              }}
            >
              Conservación
            </a>
            <a
              href="#cafe"
              onClick={closeMenu}
              style={{
                display: 'block',
                padding: '12px 0',
                borderBottom: '1px solid #C3D6CF',
                fontFamily: "'Averia Serif Libre', serif",
                fontSize: '24px',
                lineHeight: '1.3',
                textDecoration: 'none',
              }}
            >
              Café
            </a>
            <a
              href="#cuaderno"
              onClick={closeMenu}
              style={{
                display: 'block',
                padding: '12px 0',
                borderBottom: '1px solid #C3D6CF',
                fontFamily: "'Averia Serif Libre', serif",
                fontSize: '24px',
                lineHeight: '1.3',
                textDecoration: 'none',
              }}
            >
              Cuaderno
            </a>
            <a
              href="#pinturas"
              onClick={closeMenu}
              style={{
                display: 'block',
                padding: '12px 0',
                borderBottom: '1px solid #C3D6CF',
                fontFamily: "'Averia Serif Libre', serif",
                fontSize: '24px',
                lineHeight: '1.3',
                textDecoration: 'none',
              }}
            >
              Pinturas
            </a>
            <a
              href="#anfitrionas"
              onClick={closeMenu}
              style={{
                display: 'block',
                padding: '12px 0',
                borderBottom: '1px solid #C3D6CF',
                fontFamily: "'Averia Serif Libre', serif",
                fontSize: '24px',
                lineHeight: '1.3',
                textDecoration: 'none',
              }}
            >
              Anfitrionas
            </a>
            <a
              href={AIRBNB_URL}
              target="_blank"
              rel="noreferrer"
              className="boton"
              style={{
                marginTop: '24px',
                minHeight: '56px',
                border: '0',
                borderRadius: '28px',
                background: '#B02C25',
                color: '#FFFFFF',
                fontSize: '18px',
                fontWeight: '600',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                textDecoration: 'none',
              }}
            >
              Reservar en
              <img
                src={logoAirbnb}
                alt="Airbnb"
                style={{ display: 'block', width: '89px', height: '28px' }}
              />
            </a>
          </nav>
        </>
      )}
    </header>
  );
}
