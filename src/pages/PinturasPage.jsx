import { Link } from 'react-router-dom';
import Pintura from '../components/Pintura';
import { pinturas } from '../data/pinturas';
import logo from '../assets/img/logo.png';

// Reparte las obras en dos columnas para equilibrar alturas. Ajusta los id si cambian las obras.
const columna = (ids) =>
  ids
    .map((id) => pinturas.find((p) => p.id === id))
    .filter(Boolean)
    .map((p) => <Pintura key={p.id} pintura={p} />);
export default function PinturasPage() {
  return (
    <div
      style={{
        width: '100%',
        background: '#F6F9F6',
        color: '#12302B',
        fontFamily: "'Figtree', sans-serif",
        fontSize: '18px',
        lineHeight: '1.6',
      }}
    >
      <header
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: '20px clamp(20px, 5vw, 64px) 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '24px',
        }}
      >
        <Link to="/" style={{ display: 'block', lineHeight: '0' }}>
          <img
            src={logo}
            alt="Aranyay Reserva Natural, inicio"
            className="logo"
            style={{ display: 'block', width: '112px', height: 'auto' }}
          />
        </Link>
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            minHeight: '48px',
            textDecoration: 'none',
            fontSize: '17px',
            fontWeight: '600',
          }}
        >
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
          Volver a la página
        </Link>
      </header>
      <main
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: 'clamp(40px, 5vw, 72px) clamp(20px, 5vw, 64px) clamp(64px, 7vw, 104px)',
          display: 'flex',
          flexDirection: 'column',
          gap: 'clamp(40px, 5vw, 72px)',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h1
            style={{
              margin: '0',
              fontFamily: "'Averia Serif Libre', serif",
              fontWeight: '400',
              fontSize: 'clamp(44px, 6.4vw, 88px)',
              lineHeight: '1',
              letterSpacing: '-0.02em',
            }}
          >
            Pinturas hechas en la montaña
          </h1>
          <p style={{ margin: '0', maxWidth: '560px', fontSize: '19px' }}>
            Obras de Makalen y Clara, anfitrionas de Aranyay.
          </p>
        </div>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'clamp(48px, 5vw, 72px) clamp(32px, 5vw, 72px)',
            alignItems: 'flex-start',
          }}
        >
          <div
            style={{
              flex: '1.35 1 340px',
              minWidth: '0',
              display: 'flex',
              flexDirection: 'column',
              gap: 'clamp(48px, 5vw, 72px)',
            }}
          >
            {columna([2, 4])}
          </div>
          <div
            style={{
              flex: '1 1 280px',
              minWidth: '0',
              display: 'flex',
              flexDirection: 'column',
              gap: 'clamp(48px, 5vw, 72px)',
            }}
          >
            {columna([1, 3, 5])}
          </div>
        </div>
      </main>
      <footer style={{ background: '#0F4A4E', color: '#EFF8F6' }}>
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            boxSizing: 'border-box',
            padding: '36px clamp(20px, 5vw, 64px)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px 48px',
            fontSize: '16px',
          }}
        >
          <p style={{ margin: '0' }}>Corregimiento de Villacarmelo, zona rural de Cali, Colombia</p>
          <Link to="/" style={{ color: '#EFF8F6', lineHeight: '44px', fontWeight: '600' }}>
            Conocer el Nido del Agua
          </Link>
        </div>
      </footer>
    </div>
  );
}
