import reptiles from '../assets/img/reptiles.jpg';
import mamiferos from '../assets/img/mamiferos.jpg';
import anuros from '../assets/img/anuros.jpg';
import hojaPalma from '../assets/deco/hoja-palma.svg';
import ramaHojas from '../assets/deco/rama-hojas.svg';

export default function Conservacion() {
  return (
    <section
      id="conservacion"
      style={{
        position: 'relative',
        isolation: 'isolate',
        overflow: 'hidden',
        background: '#F6F9F6',
        padding: 'clamp(56px, 5.6vw, 104px) 0',
      }}
    >
      <img
        src={hojaPalma}
        alt=""
        aria-hidden="true"
        className="deco"
        style={{
          position: 'absolute',
          zIndex: '-1',
          pointerEvents: 'none',
          width: 'clamp(240px, 32vw, 440px)',
          height: 'auto',
          left: '-60px',
          bottom: '-60px',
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
          gap: '40px',
        }}
      >
        <div
          style={{ display: 'flex', flexWrap: 'wrap', gap: '20px 72px', alignItems: 'flex-end' }}
        >
          <h2
            style={{
              flex: '1.2 1 380px',
              margin: '0',
              fontFamily: "'Averia Serif Libre', serif",
              fontWeight: '400',
              fontSize: 'clamp(36px, 4.2vw, 58px)',
              lineHeight: '1.05',
              letterSpacing: '-0.01em',
            }}
          >
            Un bosque que es refugio
          </h2>
          <p style={{ flex: '1 1 320px', margin: '0' }}>
            Aquí, la conservación del bosque muy húmedo premontano es refugio para la biodiversidad
            de la región.
          </p>
        </div>
        <div style={{ position: 'relative' }}>
          <div
            className="fauna"
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 399fr) minmax(0, 501fr) minmax(0, 620fr)',
              gap: '32px',
            }}
          >
            <figure
              style={{
                margin: '0',
                minWidth: '0',
                position: 'relative',
                overflow: 'hidden',
                borderRadius: '6px',
              }}
            >
              <img
                src={reptiles}
                alt="Cinco reptiles en primer plano: un lagarto, dos serpientes, una tortuga y un pequeño caimán"
                style={{
                  display: 'block',
                  width: '100%',
                  aspectRatio: '399 / 501',
                  objectFit: 'cover',
                  objectPosition: '50% 50%',
                  borderRadius: '6px',
                }}
              />
              <figcaption
                style={{
                  position: 'absolute',
                  left: '0',
                  right: '0',
                  bottom: '0',
                  padding: '72px 20px 24px',
                  background:
                    'linear-gradient(to bottom, rgba(8, 28, 24, 0) 0%, rgba(8, 28, 24, 0.6) 48%, rgba(8, 28, 24, 0.64) 80%, rgba(8, 28, 24, 0.1) 92%)',
                  color: '#FFFFFF',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'baseline',
                  gap: '0 12px',
                  fontFamily: "'Averia Serif Libre', serif",
                  lineHeight: '1.1',
                }}
              >
                <span className="n" style={{ fontSize: '54px' }}>
                  +14
                </span>
                <span className="t" style={{ fontSize: '25px' }}>
                  reptiles
                </span>
              </figcaption>
            </figure>
            <figure
              style={{
                margin: '0',
                minWidth: '0',
                position: 'relative',
                overflow: 'hidden',
                borderRadius: '6px',
              }}
            >
              <img
                src={mamiferos}
                alt="Un olinguito de pelaje café sobre una rama cubierta de musgo"
                style={{
                  display: 'block',
                  width: '100%',
                  aspectRatio: '1 / 1',
                  objectFit: 'cover',
                  objectPosition: '52% 50%',
                  borderRadius: '6px',
                }}
              />
              <figcaption
                style={{
                  position: 'absolute',
                  left: '0',
                  right: '0',
                  bottom: '0',
                  padding: '72px 20px 24px',
                  background:
                    'linear-gradient(to bottom, rgba(8, 28, 24, 0) 0%, rgba(8, 28, 24, 0.6) 48%, rgba(8, 28, 24, 0.7) 100%)',
                  color: '#FFFFFF',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'baseline',
                  gap: '0 12px',
                  fontFamily: "'Averia Serif Libre', serif",
                  lineHeight: '1.1',
                }}
              >
                <span className="n" style={{ fontSize: '54px' }}>
                  +13
                </span>
                <span className="t" style={{ fontSize: '25px' }}>
                  mamíferos terrestres
                </span>
              </figcaption>
            </figure>
            <figure
              style={{
                margin: '0',
                minWidth: '0',
                position: 'relative',
                overflow: 'hidden',
                borderRadius: '6px',
              }}
            >
              <img
                src={anuros}
                alt="Una rana anaranjada con manchas negras sobre un tronco húmedo"
                style={{
                  display: 'block',
                  width: '100%',
                  aspectRatio: '620 / 501',
                  objectFit: 'cover',
                  objectPosition: '50% 50%',
                  borderRadius: '6px',
                }}
              />
              <figcaption
                style={{
                  position: 'absolute',
                  left: '0',
                  right: '0',
                  bottom: '0',
                  padding: '72px 20px 24px',
                  background:
                    'linear-gradient(to bottom, rgba(8, 28, 24, 0) 0%, rgba(8, 28, 24, 0.6) 48%, rgba(8, 28, 24, 0.7) 100%)',
                  color: '#FFFFFF',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'baseline',
                  gap: '0 12px',
                  fontFamily: "'Averia Serif Libre', serif",
                  lineHeight: '1.1',
                }}
              >
                <span className="n" style={{ fontSize: '54px' }}>
                  +7
                </span>
                <span className="t" style={{ fontSize: '25px' }}>
                  anuros
                </span>
              </figcaption>
            </figure>
          </div>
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
              right: 'calc(clamp(150px, 20vw, 270px) * -0.2222)',
              transform: 'scale(-1, -1)',
            }}
          />
        </div>
        <p style={{ margin: '0', fontSize: '15px', color: '#35564F' }}>
          Fotos: reptiles, Khristian V. Valencia; mamífero y anuro, [crédito de cada foto].
        </p>
      </div>
    </section>
  );
}
