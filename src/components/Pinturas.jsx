import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Pintura from './Pintura';
import { pinturas } from '../data/pinturas';
import hojaPalma from '../assets/deco/hoja-palma.svg';

export default function Pinturas() {
  const trackRef = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const prevOpacity = atStart ? 0.35 : 1;
  const nextOpacity = atEnd ? 0.35 : 1;

  const onTrack = () => {
    const t = trackRef.current;
    setAtStart(t.scrollLeft < 8);
    setAtEnd(t.scrollLeft + t.clientWidth > t.scrollWidth - 8);
  };

  const moveArt = (dir) => {
    const t = trackRef.current;
    const pad = parseFloat(getComputedStyle(t).paddingLeft) || 0;
    const stops = Array.from(t.children).map((c) => c.offsetLeft - t.offsetLeft - pad);
    const x = t.scrollLeft;
    const to = dir > 0 ? stops.find((p) => p > x + 8) : stops.filter((p) => p < x - 8).pop();
    t.scrollTo({ left: to ?? (dir > 0 ? t.scrollWidth : 0), behavior: 'smooth' });
  };
  const prevArt = () => moveArt(-1);
  const nextArt = () => moveArt(1);
  return (
    <section
      id="pinturas"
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
          width: 'clamp(240px, 34vw, 460px)',
          height: 'auto',
          right: '-50px',
          bottom: '-70px',
          transform: 'scaleX(-1)',
        }}
      />
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: '0 clamp(20px, 5vw, 64px) 40px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '24px 48px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '820px' }}>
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
            Pinturas hechas en la montaña
          </h2>
          <p style={{ margin: '0' }}>
            Makalen y Clara también pintan. Estas son algunas de sus obras.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            type="button"
            onClick={prevArt}
            aria-label="Pinturas anteriores"
            style={{
              width: '52px',
              height: '52px',
              padding: '0',
              border: '2px solid #12403A',
              borderRadius: '26px',
              background: 'transparent',
              color: '#12403A',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: prevOpacity,
            }}
          >
            <svg
              aria-hidden="true"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={nextArt}
            aria-label="Pinturas siguientes"
            style={{
              width: '52px',
              height: '52px',
              padding: '0',
              border: '2px solid #12403A',
              borderRadius: '26px',
              background: 'transparent',
              color: '#12403A',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: nextOpacity,
            }}
          >
            <svg
              aria-hidden="true"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
      <div
        className="carrusel"
        onScroll={onTrack}
        tabIndex={0}
        role="region"
        aria-label="Carrusel de pinturas"
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '32px',
          overflowX: 'auto',
          scrollSnapType: 'x proximity',
          scrollPaddingLeft: 'max(clamp(20px, 5vw, 64px), calc(50% - 576px))',
          padding: '0 max(clamp(20px, 5vw, 64px), calc(50% - 576px))',
          scrollbarWidth: 'none',
        }}
        ref={trackRef}
      >
        {pinturas.map((pintura) => (
          <Pintura key={pintura.id} pintura={pintura} carrusel />
        ))}
      </div>
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: '40px clamp(20px, 5vw, 64px) 0',
        }}
      >
        <Link
          to="/pinturas"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            minHeight: '52px',
            padding: '0 26px',
            borderRadius: '28px',
            background: '#12403A',
            color: '#FFFFFF',
            textDecoration: 'none',
            fontWeight: '600',
          }}
        >
          Ver las pinturas completas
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
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
