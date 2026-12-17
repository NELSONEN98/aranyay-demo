const serif = "'Averia Serif Libre', serif";

// Una obra con su ficha. Si la pintura no tiene `imagen`, se ve un recuadro de color.
export default function Pintura({ pintura, carrusel = false }) {
  const { id, imagen, alt, titulo, detalle, proporcion, color, colorClaro, texto } = pintura;
  // En el carrusel todas tienen la misma altura; el ancho sale de la proporción.
  const ancho = `clamp(${228 * proporcion}px, ${34 * proporcion}vw, ${440 * proporcion}px)`;
  return (
    <figure
      style={
        carrusel
          ? { flex: 'none', margin: 0, width: ancho, scrollSnapAlign: 'start' }
          : { margin: 0 }
      }
    >
      {imagen ? (
        <img
          src={imagen}
          alt={alt ?? titulo}
          loading="lazy"
          style={{
            display: 'block',
            width: '100%',
            aspectRatio: proporcion,
            objectFit: carrusel ? 'cover' : 'contain',
          }}
        />
      ) : (
        <div
          style={{
            width: '100%',
            aspectRatio: proporcion,
            background: carrusel ? color : colorClaro,
            color: carrusel ? texto : '#12302B',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 16,
          }}
        >
          Pintura {id}
        </div>
      )}
      <figcaption style={{ paddingTop: 14, fontSize: 16, lineHeight: 1.45 }}>
        <span style={{ fontFamily: serif, fontStyle: 'italic', fontSize: carrusel ? 21 : 25 }}>
          {titulo}
        </span>
        <br />
        {detalle}
      </figcaption>
    </figure>
  );
}
