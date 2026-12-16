import logoAirbnb from '../assets/img/airbnb.png';
import { AIRBNB_URL } from '../data/links';
import logo from '../assets/img/logo.png';

export default function Footer() {
  return (
    <footer style={{ background: '#0F4A4E', color: '#EFF8F6' }}>
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 150"
        preserveAspectRatio="none"
        style={{
          display: 'block',
          width: '100%',
          height: 'clamp(70px, 10vw, 150px)',
          background: 'linear-gradient(#E4EEEA 50%, #0F4A4E 50%)',
          position: 'relative',
          top: '-2px',
          marginBottom: '-2px',
        }}
      >
        <path d="M0 40 C240 0 420 70 720 40 C1020 10 1200 70 1440 30 V150 H0Z" fill="#8CC6C6" />
        <path d="M0 75 C260 40 460 105 740 75 C1020 48 1220 100 1440 66 V150 H0Z" fill="#3F9498" />
        <path
          d="M0 112 C280 82 500 138 780 110 C1040 86 1240 132 1440 104 V150 H0Z"
          fill="#0F4A4E"
        />
      </svg>
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: 'clamp(32px, 3vw, 44px) clamp(20px, 5vw, 64px) 36px',
          display: 'flex',
          flexDirection: 'column',
          gap: '56px',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '40px 72px',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: '28px',
            }}
          >
            <h2
              style={{
                margin: '0',
                maxWidth: '900px',
                fontFamily: "'Averia Serif Libre', serif",
                fontWeight: '400',
                fontSize: 'clamp(40px, 6vw, 88px)',
                lineHeight: '1',
                letterSpacing: '-0.02em',
              }}
            >
              El nido los espera
            </h2>
            <p style={{ margin: '0', maxWidth: '520px', fontSize: '19px' }}>
              Reserven por Airbnb o escríbannos si quieren preguntar algo antes de venir.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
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
                  border: '2px solid #EFF8F6',
                  borderRadius: '23px',
                  background: 'transparent',
                  color: '#EFF8F6',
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
                  <path d="M4 20l1.300-4A8 8 0 1 1 8.300 19z" />
                  <path d="M9 11h6M9 14h4" />
                </svg>
                Escribir por WhatsApp
              </button>
            </div>
          </div>
          <img
            src={logo}
            alt="Aranyay Reserva Natural"
            style={{ display: 'block', width: '200px', height: 'auto' }}
          />
        </div>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '24px 48px',
            fontSize: '16px',
          }}
        >
          <p style={{ margin: '0' }}>Corregimiento de Villacarmelo, zona rural de Cali, Colombia</p>
        </div>
      </div>
    </footer>
  );
}
