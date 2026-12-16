import cafe from '../assets/img/cafe.jpg';

export default function Cafe() {
  return (
    <section
      id="cafe"
      style={{ background: '#0E3630', color: '#EAF3EF', display: 'flex', flexWrap: 'wrap' }}
    >
      <div
        style={{
          flex: '1.1 1 380px',
          minWidth: '0',
          boxSizing: 'border-box',
          padding:
            'clamp(56px, 5.6vw, 104px) clamp(20px, 5vw, 72px) clamp(56px, 5.6vw, 104px) max(clamp(20px, 5vw, 64px), calc(50% - 576px))',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          gap: '24px',
        }}
      >
        <h2
          style={{
            margin: '0',
            fontFamily: "'Averia Serif Libre', serif",
            fontWeight: '400',
            fontSize: 'clamp(40px, 5vw, 76px)',
            lineHeight: '1',
            letterSpacing: '-0.02em',
          }}
        >
          Café Aranyay, cultivado a 1.500 metros
        </h2>
        <p style={{ margin: '0', maxWidth: '480px', fontSize: '19px' }}>
          La reserva está dedicada a la producción de su propio café. En la experiencia del café lo
          conocen aquí mismo, donde crece.
        </p>
        <button
          type="button"
          className="cta"
          style={{
            marginTop: '8px',
            minHeight: '50px',
            padding: '0 26px',
            border: '0',
            borderRadius: '25px',
            background: '#F0C35A',
            color: '#12302B',
            fontSize: '17px',
            fontWeight: '600',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
          }}
        >
          <svg
            aria-hidden="true"
            width="21"
            height="21"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 10h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" />
            <path d="M17 11h1.500a2.500 2.500 0 0 1 0 5H17" />
            <path d="M8.500 3.500c-1 1.200 1 2 0 3.300M12.500 3.500c-1 1.200 1 2 0 3.300" />
          </svg>
          Pedir café
        </button>
      </div>
      <div
        style={{
          flex: '1 1 340px',
          minWidth: '0',
          position: 'relative',
          minHeight: 'clamp(400px, 43vw, 720px)',
        }}
      >
        <img
          src={cafe}
          alt="Taza de café humeante junto a un plato de madera con cerezas de café recién recogidas"
          style={{
            position: 'absolute',
            left: '0',
            top: '0',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '40% 32%',
          }}
        />
      </div>
    </section>
  );
}
