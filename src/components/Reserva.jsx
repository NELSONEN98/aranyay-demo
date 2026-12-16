import miradorHamaca from '../assets/img/mirador-hamaca.jpg';
import miradorMalla from '../assets/img/mirador-malla.jpg';
import piscinaNoche from '../assets/img/piscina-noche.jpg';
import rio from '../assets/img/rio.jpg';
import guadua from '../assets/deco/guadua.svg';

export default function Reserva() {
  return (
    <section
      id="reserva"
      style={{
        position: 'relative',
        isolation: 'isolate',
        overflow: 'hidden',
        padding: 'clamp(56px, 5.6vw, 104px) 0',
      }}
    >
      <img
        src={guadua}
        alt=""
        aria-hidden="true"
        className="deco"
        style={{
          position: 'absolute',
          zIndex: '-1',
          pointerEvents: 'none',
          width: 'clamp(150px, 17vw, 240px)',
          height: 'auto',
          right: '-40px',
          top: '-20px',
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
            Una reserva natural para recorrer sin afán
          </h2>
          <p style={{ flex: '1 1 320px', margin: '0' }}>
            Aranyay queda en el corregimiento de Villacarmelo, zona rural de Cali. Además del
            hospedaje, esto es lo que encuentran aquí.
          </p>
        </div>
        <article style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px 32px' }}>
            <div style={{ flex: '1.875 1 380px', minWidth: '0' }}>
              <img
                src={miradorHamaca}
                alt="Una persona mira el bosque desde la baranda, junto a una hamaca y tazas de café"
                style={{
                  display: 'block',
                  width: '100%',
                  aspectRatio: '3 / 2',
                  objectFit: 'cover',
                  borderRadius: '6px',
                }}
              />
            </div>
            <div style={{ flex: '1 1 240px', minWidth: '0' }}>
              <img
                src={miradorMalla}
                alt="Dos personas descansan sobre una malla suspendida entre los árboles, con una copa de vino en primer plano"
                style={{
                  display: 'block',
                  width: '100%',
                  aspectRatio: '7 / 8',
                  objectFit: 'cover',
                  borderRadius: '6px',
                }}
              />
            </div>
          </div>
          <h3
            style={{
              margin: '6px 0 0',
              fontFamily: "'Averia Serif Libre', serif",
              fontWeight: '400',
              fontSize: '30px',
              lineHeight: '1.15',
            }}
          >
            El mirador
          </h3>
          <p style={{ margin: '0' }}>
            Espacio social con horno de barro, asador, fogón de leña y cocina completa.
          </p>
        </article>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '48px 32px' }}>
          <article
            style={{
              flex: '1 1 320px',
              minWidth: '0',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <img
              src={piscinaNoche}
              alt="La piscina iluminada al anochecer, con el kiosco encendido al fondo"
              style={{
                display: 'block',
                width: '100%',
                aspectRatio: '3 / 2',
                objectFit: 'cover',
                objectPosition: '50% 62%',
                borderRadius: '6px',
              }}
            />
            <h3
              style={{
                margin: '6px 0 0',
                fontFamily: "'Averia Serif Libre', serif",
                fontWeight: '400',
                fontSize: '30px',
                lineHeight: '1.15',
              }}
            >
              Piscina de agua natural
            </h3>
            <p style={{ margin: '0' }}>
              Para refrescarse después de caminar, con el bosque alrededor.
            </p>
          </article>
          <article
            style={{
              flex: '1 1 320px',
              minWidth: '0',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <img
              src={rio}
              alt="Dos caminantes frente a una cascada en medio del bosque"
              style={{
                display: 'block',
                width: '100%',
                aspectRatio: '3 / 2',
                objectFit: 'cover',
                objectPosition: '50% 90%',
                borderRadius: '6px',
              }}
            />
            <h3
              style={{
                margin: '6px 0 0',
                fontFamily: "'Averia Serif Libre', serif",
                fontWeight: '400',
                fontSize: '30px',
                lineHeight: '1.15',
              }}
            >
              Senderismo
            </h3>
            <p style={{ margin: '0' }}>
              Caminatas por la reserva, entre el bosque y los cultivos de café y cacao.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
