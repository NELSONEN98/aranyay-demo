import anfitrionas from '../assets/img/anfitrionas.jpg';
import hojaPalmaOscura from '../assets/deco/hoja-palma-oscura.svg';
import ramaHojas from '../assets/deco/rama-hojas.svg';

export default function Anfitrionas() {
  return (
    <section
      id="anfitrionas"
      style={{
        position: 'relative',
        isolation: 'isolate',
        overflow: 'hidden',
        background: '#E4EEEA',
        padding: 'clamp(56px, 5.6vw, 104px) 0',
      }}
    >
      <img
        src={hojaPalmaOscura}
        alt=""
        aria-hidden="true"
        className="deco"
        style={{
          position: 'absolute',
          zIndex: '-1',
          pointerEvents: 'none',
          width: 'clamp(260px, 36vw, 500px)',
          height: 'auto',
          right: '-70px',
          top: '-40px',
        }}
      />
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: '0 clamp(20px, 5vw, 64px)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '48px 72px',
          alignItems: 'center',
        }}
      >
        <div style={{ flex: '1 1 300px', minWidth: '0', maxWidth: '460px' }}>
          <div style={{ position: 'relative' }}>
            <img
              src={anfitrionas}
              alt="Makalen y Clara sonríen bajo un techo de guadua, con el bosque detrás"
              style={{
                display: 'block',
                width: '100%',
                aspectRatio: '4 / 5',
                objectFit: 'cover',
                borderRadius: '230px 230px 6px 6px',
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
                bottom: 'calc(clamp(150px, 20vw, 270px) * -0.2222)',
                left: 'calc(clamp(150px, 20vw, 270px) * -0.2222)',
                transform: 'scale(1, 1)',
              }}
            />
          </div>
        </div>
        <div
          style={{
            flex: '1.35 1 380px',
            minWidth: '0',
            display: 'flex',
            flexDirection: 'column',
            gap: '28px',
          }}
        >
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
            Makalen y Clara, anfitrionas de la montaña
          </h2>
          <p style={{ margin: '0', fontSize: '20px', maxWidth: '600px' }}>
            Somos anfitrionas de la montaña en Aranyay, una reserva natural de bosque donde
            cultivamos café y cacao. Cuidamos este lugar con cariño y recibimos a quienes llegan
            como invitados, compartiendo la tranquilidad, la naturaleza y una forma más serena de
            habitar el tiempo.
          </p>
          <p
            style={{
              margin: '0',
              fontFamily: "'Averia Serif Libre', serif",
              fontStyle: 'italic',
              fontSize: '26px',
              lineHeight: '1.3',
            }}
          >
            Aranyay: una pequeña fábula en la montaña.
          </p>
          <dl
            style={{
              margin: '0',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '20px clamp(20px, 4vw, 48px)',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column-reverse' }}>
              <dt style={{ fontSize: '16px' }}>Calificación</dt>
              <dd
                style={{
                  margin: '0',
                  fontFamily: "'Averia Serif Libre', serif",
                  fontSize: '40px',
                  lineHeight: '1.15',
                }}
              >
                5.0
              </dd>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column-reverse' }}>
              <dt style={{ fontSize: '16px' }}>Reseñas en Airbnb</dt>
              <dd
                style={{
                  margin: '0',
                  fontFamily: "'Averia Serif Libre', serif",
                  fontSize: '40px',
                  lineHeight: '1.15',
                }}
              >
                13
              </dd>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column-reverse' }}>
              <dt style={{ fontSize: '16px' }}>Años anfitrionando</dt>
              <dd
                style={{
                  margin: '0',
                  fontFamily: "'Averia Serif Libre', serif",
                  fontSize: '40px',
                  lineHeight: '1.15',
                }}
              >
                7
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
