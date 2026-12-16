import { Link } from 'react-router-dom';
import Cita from './Cita';
import { entradas } from '../data/entradas';
import cuaderno from '../assets/img/cuaderno.jpg';
import heliconia from '../assets/deco/heliconia.svg';
import ramaHojas from '../assets/deco/rama-hojas.svg';

export default function Cuaderno() {
  const [principal, ...otras] = entradas;
  return (
    <section
      id="cuaderno"
      style={{
        position: 'relative',
        isolation: 'isolate',
        overflow: 'hidden',
        padding: 'clamp(56px, 5.6vw, 104px) 0',
      }}
    >
      <img
        src={heliconia}
        alt=""
        aria-hidden="true"
        className="deco ancho"
        style={{
          position: 'absolute',
          zIndex: '-1',
          pointerEvents: 'none',
          width: 'clamp(260px, 23vw, 330px)',
          height: 'auto',
          right: 'clamp(0px, 2vw, 60px)',
          bottom: '-8px',
        }}
      />
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: '0 clamp(20px, 5vw, 64px)',
          display: 'flex',
          flexDirection: 'column',
          gap: '48px',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '24px 72px',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ maxWidth: '640px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h2
              style={{
                margin: '0',
                fontFamily: "'Averia Serif Libre', serif",
                fontWeight: '400',
                fontSize: 'clamp(36px, 4.2vw, 58px)',
                lineHeight: '1.05',
                letterSpacing: '-0.01em',
              }}
            >
              Cuaderno de la montaña
            </h2>
            <p style={{ margin: '0' }}>El blog de Makalen y Clara, escrito desde la reserva.</p>
          </div>
          <Link
            to="/escribir"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              minHeight: '48px',
              padding: '0 22px',
              border: '2px solid #12403A',
              borderRadius: '26px',
              textDecoration: 'none',
              fontSize: '16px',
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
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 20l1-5L16 4l4 4L9 19z" />
              <path d="M13 7l4 4" />
            </svg>
            Anfitrionas: escribir
          </Link>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '48px 64px' }}>
          <article
            style={{
              flex: '1.35 1 420px',
              minWidth: '0',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <div style={{ position: 'relative' }}>
              <img
                src={cuaderno}
                alt="Cuaderno abierto con dibujos de montañas y café sobre una mesa de madera, junto a una taza, una cámara y un gato dormido, con la montaña al fondo"
                style={{
                  display: 'block',
                  width: '100%',
                  aspectRatio: '3 / 2',
                  objectFit: 'cover',
                  borderRadius: '6px',
                }}
              />
              <img
                src={ramaHojas}
                alt=""
                aria-hidden="true"
                className="deco"
                style={{
                  position: 'absolute',
                  pointerEvents: 'none',
                  width: 'clamp(150px, 20vw, 270px)',
                  height: 'clamp(150px, 20vw, 270px)',
                  top: 'calc(clamp(150px, 20vw, 270px) * -0.2222)',
                  left: 'calc(clamp(150px, 20vw, 270px) * -0.2222)',
                  transform: 'scale(1, -1)',
                }}
              />
            </div>
            <p style={{ margin: '6px 0 0', fontSize: '16px', color: '#35564F' }}>
              {principal.fecha}, por {principal.autora}
            </p>
            <h3
              style={{
                margin: '0',
                fontFamily: "'Averia Serif Libre', serif",
                fontWeight: '400',
                fontSize: 'clamp(30px, 3vw, 42px)',
                lineHeight: '1.1',
              }}
            >
              {principal.titulo}
            </h3>
            <p style={{ margin: '0', maxWidth: '580px' }}>
              <Cita>{principal.texto}</Cita>
            </p>
          </article>
          <div
            style={{ flex: '1 1 320px', minWidth: '0', display: 'flex', flexDirection: 'column' }}
          >
            {otras.map((entrada, i) => (
              <article
                key={entrada.id}
                style={{
                  paddingTop: i === 0 ? 0 : 28,
                  paddingBottom: i === otras.length - 1 ? 0 : 28,
                  borderBottom: i === otras.length - 1 ? 'none' : '1px solid #9DB9B1',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <p style={{ margin: '0', fontSize: '16px', color: '#35564F' }}>
                  {entrada.fecha}, por {entrada.autora}
                </p>
                <h3
                  style={{
                    margin: '0',
                    fontFamily: "'Averia Serif Libre', serif",
                    fontWeight: '400',
                    fontSize: '27px',
                    lineHeight: '1.2',
                  }}
                >
                  {entrada.titulo}
                </h3>
                <p style={{ margin: '0' }}>
                  <Cita>{entrada.texto}</Cita>
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
