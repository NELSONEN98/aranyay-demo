import Header from './Header';
import Disponibilidad from './Disponibilidad';
import hero from '../assets/img/hero.jpg';
import logoAirbnb from '../assets/img/airbnb.png';
import { AIRBNB_URL } from '../data/links';

export default function Hero() {
  return (
    <div
      id="inicio"
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        minHeight: 'clamp(800px, 70vw, 1240px)',
        background: '#12302B',
      }}
    >
      <img
        src={hero}
        alt="Piscina de agua natural frente a las montañas y el bosque"
        style={{
          position: 'absolute',
          left: '0',
          top: '0',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: '64% 86%',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '0',
          top: '0',
          width: '100%',
          height: '100%',
          background:
            'linear-gradient(to right, rgba(8, 28, 40, 0.3) 0%, rgba(8, 28, 40, 0.22) min(300px, 70%), rgba(8, 28, 40, 0) max(62%, 640px)), linear-gradient(to bottom, rgba(8, 28, 40, 0.5) 0%, rgba(8, 28, 40, 0.38) 45%, rgba(8, 28, 40, 0) 80%)',
        }}
      />
      <Header />
      <section
        style={{
          position: 'relative',
          width: '100%',
          flex: '1',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            width: '100%',
            flex: '1',
            display: 'flex',
            flexDirection: 'column',
            maxWidth: '1280px',
            margin: '0 auto',
            boxSizing: 'border-box',
            padding: 'clamp(56px, 7vw, 130px) clamp(20px, 5vw, 64px) clamp(20px, 2vw, 36px)',
            position: 'relative',
            zIndex: '2',
          }}
        >
          <div
            style={{
              maxWidth: '680px',
              flex: '1',
              color: '#FFFFFF',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: '24px',
            }}
          >
            <p
              style={{
                margin: '0',
                maxWidth: '620px',
                fontFamily: "'Averia Serif Libre', serif",
                fontSize: 'clamp(27px, 3vw, 40px)',
                lineHeight: '1.2',
              }}
            >
              Un espacio íntimo para dos en medio del bosque, pensado para pausar, respirar y volver
              a lo esencial.
            </p>
            <p style={{ margin: '0', maxWidth: '400px', fontSize: '16px', fontWeight: '500' }}>
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="#FFFFFF"
                style={{ display: 'inline-block', verticalAlign: '-2px', marginRight: '6px' }}
              >
                <path d="M12 1.8l3.15 6.4 7.05 1.02-5.1 4.97 1.2 7.02L12 17.9l-6.300 3.310 1.200-7.020-5.100-4.970 7.050-1.020z" />
              </svg>
              5.0 en Airbnb, 13 reseñas.
              <br />
              Superanfitrionas, con 7 años recibiendo huéspedes.
            </p>
            <Disponibilidad />
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px',
                marginTop: 'auto',
                paddingTop: '24px',
              }}
            >
              <a
                href={AIRBNB_URL}
                target="_blank"
                rel="noreferrer"
                className="cta"
                style={{
                  minHeight: '46px',
                  padding: '0 22px',
                  border: '0',
                  borderRadius: '23px',
                  background: '#B02C25',
                  color: '#FFFFFF',
                  fontSize: '16px',
                  fontWeight: '600',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  textDecoration: 'none',
                }}
              >
                Reservar en
                <img
                  src={logoAirbnb}
                  alt="Airbnb"
                  style={{ display: 'block', width: '73px', height: '23px' }}
                />
              </a>
              <button
                type="button"
                className="cta"
                style={{
                  minHeight: '46px',
                  padding: '0 20px',
                  border: '2px solid #12403A',
                  borderRadius: '23px',
                  background: '#F4F8F5',
                  color: '#12403A',
                  fontSize: '16px',
                  fontWeight: '600',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <svg
                  aria-hidden="true"
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 20l1.3-4A8 8 0 1 1 8.300 19z" />
                  <path d="M9 11h6M9 14h4" />
                </svg>
                Escribir por WhatsApp
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
