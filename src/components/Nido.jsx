import hamaca from '../assets/img/hamaca.jpg';
import claroAlto from '../assets/img/claro-alto.jpg';
import hojaPalma from '../assets/deco/hoja-palma.svg';
import ramaCafe from '../assets/deco/rama-cafe.svg';

export default function Nido() {
  return (
    <section
      id="nido"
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
          width: 'clamp(260px, 36vw, 500px)',
          height: 'auto',
          right: '-70px',
          top: '-50px',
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
        <div style={{ flex: '1.35 1 420px', minWidth: '0' }}>
          <div style={{ position: 'relative' }}>
            <img
              src={hamaca}
              alt="Espacio de guadua abierto al bosque, con una hamaca, sillas y una mesa baja con una planta"
              style={{
                display: 'block',
                width: '100%',
                aspectRatio: '3 / 2',
                objectFit: 'cover',
                borderRadius: '6px',
              }}
            />
            <img
              src={ramaCafe}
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
            flex: '1 1 320px',
            minWidth: '0',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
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
            Descansar al ritmo de la montaña
          </h2>
          <p style={{ margin: '0' }}>
            Nido del Agua está rodeado de naturaleza y abierto al bosque. Es un lugar para dos,
            acogedor y sin prisa.
          </p>
          <p style={{ margin: '0' }}>
            La casa es modular, de guadua y bahareque, construida con criterios bioclimáticos para
            respetar el entorno y mimetizarse con él.
          </p>
        </div>
      </div>
      <div
        style={{
          maxWidth: '1280px',
          margin: 'clamp(48px, 5vw, 72px) auto 0',
          boxSizing: 'border-box',
          padding: '0 clamp(20px, 5vw, 64px)',
        }}
      >
        <img
          src={claroAlto}
          alt="Terraza de guadua con mesa, hamaca y vista al bosque"
          style={{
            display: 'block',
            width: '100%',
            aspectRatio: '12 / 5',
            objectFit: 'cover',
            borderRadius: '6px',
          }}
        />
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '16px 72px',
            paddingTop: '32px',
            alignItems: 'baseline',
          }}
        >
          <h3
            style={{
              flex: '1 1 280px',
              margin: '0',
              fontFamily: "'Averia Serif Libre', serif",
              fontWeight: '400',
              fontSize: 'clamp(30px, 3vw, 42px)',
              lineHeight: '1.1',
            }}
          >
            Claro Alto, solo para ustedes
          </h3>
          <p style={{ flex: '1.35 1 360px', margin: '0', maxWidth: '620px' }}>
            La estadía incluye este espacio de uso exclusivo para los huéspedes del nido, con hamaca
            y vistas al paisaje. Ideal para leer, conversar o simplemente contemplar.
          </p>
        </div>
      </div>
    </section>
  );
}
