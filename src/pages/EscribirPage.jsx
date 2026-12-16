import { useState } from 'react';
import { Link } from 'react-router-dom';

// Prototipo: las entradas viven solo en memoria. Para publicarlas de verdad hay que
// conectar esta pantalla a un sistema de blog (CMS o API) con acceso privado.
const VACIA = {
  id: null,
  title: '',
  text: '',
  author: 'Makalen y Clara',
  topic: 'El bosque',
  photo: '',
};
const INICIALES = [
  {
    ...VACIA,
    id: 1,
    title: 'La cosecha del café empieza por el color',
    author: 'Makalen',
    topic: 'Café y cacao',
    status: 'Publicada',
  },
  { ...VACIA, id: 2, title: 'Lo que se ve desde Claro Alto', author: 'Clara', status: 'Borrador' },
];
export default function EscribirPage() {
  const [actual, setActual] = useState(VACIA);
  const [lista, setLista] = useState(INICIALES);
  const [aviso, setAviso] = useState({ texto: '', error: false });
  const { title, text, author, topic, photo } = actual;

  const cambiar = (campo) => (ev) => {
    setActual({ ...actual, [campo]: ev.target.value });
    setAviso({ texto: '', error: false });
  };
  const onTitle = cambiar('title');
  const onText = cambiar('text');
  const onAuthor = cambiar('author');
  const onTopic = cambiar('topic');
  const onPhoto = (ev) => {
    const archivo = ev.target.files?.[0];
    if (!archivo) return;
    const lector = new FileReader();
    lector.onload = () => setActual((a) => ({ ...a, photo: lector.result }));
    lector.readAsDataURL(archivo);
  };

  const guardar = (status) => {
    if (!title.trim()) return setAviso({ texto: 'Falta el título.', error: true });
    if (status === 'Publicada' && !text.trim())
      return setAviso({ texto: 'Falta el texto para poder publicar.', error: true });
    const id = actual.id ?? Math.max(0, ...lista.map((e) => e.id)) + 1;
    const entrada = { ...actual, id, status };
    setLista(actual.id ? lista.map((e) => (e.id === id ? entrada : e)) : [entrada, ...lista]);
    setActual(entrada);
    setAviso({
      texto: status === 'Publicada' ? 'Entrada publicada.' : 'Borrador guardado.',
      error: false,
    });
  };
  const saveDraft = () => guardar('Borrador');
  const publish = () => guardar('Publicada');
  const abrir = (entrada) => {
    setActual(entrada);
    setAviso({ texto: '', error: false });
  };
  const fresh = () => abrir(VACIA);

  const heading = actual.id ? 'Editar entrada' : 'Nueva entrada';
  const limpio = text.trim();
  const previewTitle = title || 'El título aparece aquí';
  const previewText = !limpio
    ? 'Y aquí, las primeras líneas del texto.'
    : limpio.length > 150
      ? limpio.slice(0, 150).trim() + '…'
      : limpio;
  const hasPhoto = Boolean(photo);
  const noPhoto = !photo;
  const message = aviso.texto;
  const msgColor = aviso.error ? '#A82A23' : '#1C6149';
  const entries = lista.map((e) => ({
    ...e,
    bg: e.status === 'Publicada' ? '#12403A' : '#F3DDA4',
    fg: e.status === 'Publicada' ? '#FFFFFF' : '#4A3305',
    open: () => abrir(e),
  }));
  return (
    <div
      style={{
        width: '100%',
        minHeight: '100vh',
        background: '#E4EEEA',
        color: '#12302B',
        fontFamily: "'Figtree', sans-serif",
        fontSize: '17px',
        lineHeight: '1.55',
      }}
    >
      <header
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: '20px clamp(20px, 4vw, 48px)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px 24px',
        }}
      >
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            minHeight: '44px',
            textDecoration: 'none',
            fontWeight: '500',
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
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
          Volver a la página
        </Link>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <button
            type="button"
            onClick={saveDraft}
            style={{
              minHeight: '48px',
              padding: '0 22px',
              border: '2px solid #12403A',
              borderRadius: '24px',
              background: 'transparent',
              color: '#12403A',
              fontSize: '17px',
              fontWeight: '600',
            }}
          >
            Guardar borrador
          </button>
          <button
            type="button"
            onClick={publish}
            style={{
              minHeight: '48px',
              padding: '0 26px',
              border: '0',
              borderRadius: '24px',
              background: '#12403A',
              color: '#FFFFFF',
              fontSize: '17px',
              fontWeight: '600',
            }}
          >
            Publicar
          </button>
        </div>
      </header>
      <main
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: '12px clamp(20px, 4vw, 48px) 64px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '40px',
          alignItems: 'flex-start',
        }}
      >
        <section
          style={{
            flex: '999 1 520px',
            minWidth: '0',
            boxSizing: 'border-box',
            background: '#F9FBF9',
            borderRadius: '8px',
            padding: 'clamp(24px, 4vw, 56px)',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
          }}
        >
          <h1 style={{ margin: '0', fontSize: '17px', fontWeight: '600', lineHeight: '1.4' }}>
            {heading}
          </h1>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label htmlFor="titulo" style={{ fontSize: '16px', color: '#35564F' }}>
              Título
            </label>
            <input
              id="titulo"
              type="text"
              value={title}
              onChange={onTitle}
              placeholder="¿De qué va hoy?"
              style={{
                width: '100%',
                boxSizing: 'border-box',
                border: '0',
                borderBottom: '2px solid #9DB9B1',
                background: 'transparent',
                padding: '8px 0 12px',
                fontFamily: "'Averia Serif Libre', serif",
                fontSize: 'clamp(28px, 3.4vw, 44px)',
                lineHeight: '1.2',
                color: '#12302B',
              }}
            />
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
            <div
              style={{ flex: '1 1 200px', display: 'flex', flexDirection: 'column', gap: '6px' }}
            >
              <label htmlFor="autora" style={{ fontSize: '16px', color: '#35564F' }}>
                Escribe
              </label>
              <select
                id="autora"
                value={author}
                onChange={onAuthor}
                style={{
                  minHeight: '48px',
                  border: '1px solid #7FA097',
                  borderRadius: '6px',
                  background: '#FFFFFF',
                  padding: '0 12px',
                  font: 'inherit',
                  color: '#12302B',
                }}
              >
                <option value="Makalen">Makalen</option>
                <option value="Clara">Clara</option>
                <option value="Makalen y Clara">Makalen y Clara</option>
              </select>
            </div>
            <div
              style={{ flex: '1 1 200px', display: 'flex', flexDirection: 'column', gap: '6px' }}
            >
              <label htmlFor="tema" style={{ fontSize: '16px', color: '#35564F' }}>
                Tema
              </label>
              <select
                id="tema"
                value={topic}
                onChange={onTopic}
                style={{
                  minHeight: '48px',
                  border: '1px solid #7FA097',
                  borderRadius: '6px',
                  background: '#FFFFFF',
                  padding: '0 12px',
                  font: 'inherit',
                  color: '#12302B',
                }}
              >
                <option value="El bosque">El bosque</option>
                <option value="Café y cacao">Café y cacao</option>
                <option value="Pintura">Pintura</option>
                <option value="La casa">La casa</option>
              </select>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label htmlFor="texto" style={{ fontSize: '16px', color: '#35564F' }}>
              Texto
            </label>
            <textarea
              id="texto"
              value={text}
              onChange={onText}
              rows={11}
              placeholder="Escriban aquí. Para separar párrafos, dejen una línea en blanco."
              style={{
                width: '100%',
                boxSizing: 'border-box',
                border: '1px solid #7FA097',
                borderRadius: '6px',
                background: '#FFFFFF',
                padding: '18px',
                font: 'inherit',
                fontSize: '18px',
                lineHeight: '1.65',
                color: '#12302B',
                resize: 'vertical',
              }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label htmlFor="foto" style={{ fontSize: '16px', color: '#35564F' }}>
              Foto de portada
            </label>
            <input
              id="foto"
              type="file"
              accept="image/*"
              onChange={onPhoto}
              style={{
                minHeight: '48px',
                boxSizing: 'border-box',
                width: '100%',
                border: '1px dashed #7FA097',
                borderRadius: '6px',
                padding: '10px 12px',
                font: 'inherit',
                fontSize: '16px',
                color: '#12302B',
              }}
            />
          </div>
          <p
            role="status"
            style={{ margin: '0', minHeight: '26px', fontWeight: '600', color: msgColor }}
          >
            {message}
          </p>
        </section>
        <aside
          style={{
            flex: '1 1 340px',
            minWidth: '0',
            display: 'flex',
            flexDirection: 'column',
            gap: '40px',
          }}
        >
          <section style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h2 style={{ margin: '0', fontSize: '17px', fontWeight: '600' }}>
              Así se verá en la página
            </h2>
            {hasPhoto && (
              <>
                <img
                  src={photo}
                  alt="Portada elegida"
                  style={{
                    display: 'block',
                    width: '100%',
                    aspectRatio: '16 / 10',
                    objectFit: 'cover',
                    borderRadius: '6px',
                  }}
                />
              </>
            )}
            {noPhoto && (
              <>
                <div
                  style={{
                    width: '100%',
                    aspectRatio: '16 / 10',
                    borderRadius: '6px',
                    background: '#A9C9C0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '16px',
                  }}
                >
                  Foto de portada
                </div>
              </>
            )}
            <p style={{ margin: '0', fontSize: '16px', color: '#35564F' }}>
              {topic}, por {author}
            </p>
            <p
              style={{
                margin: '0',
                fontFamily: "'Averia Serif Libre', serif",
                fontSize: '30px',
                lineHeight: '1.15',
                overflowWrap: 'anywhere',
              }}
            >
              {previewTitle}
            </p>
            <p style={{ margin: '0', overflowWrap: 'anywhere' }}>{previewText}</p>
          </section>
          <section style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <h2 style={{ margin: '0', fontSize: '17px', fontWeight: '600' }}>Sus entradas</h2>
              <button
                type="button"
                onClick={fresh}
                style={{
                  minHeight: '44px',
                  padding: '0 4px',
                  border: '0',
                  background: 'transparent',
                  color: '#12403A',
                  fontSize: '16px',
                  fontWeight: '600',
                  textDecoration: 'underline',
                  textUnderlineOffset: '4px',
                }}
              >
                Nueva entrada
              </button>
            </div>
            {entries.map((e) => (
              <button
                key={e.id}
                type="button"
                onClick={e.open}
                style={{
                  width: '100%',
                  minHeight: '64px',
                  padding: '12px 0',
                  border: '0',
                  borderTop: '1px solid #9DB9B1',
                  background: 'transparent',
                  color: '#12302B',
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                  fontSize: '17px',
                }}
              >
                <span
                  style={{
                    minWidth: '0',
                    overflowWrap: 'anywhere',
                    fontFamily: "'Averia Serif Libre', serif",
                    fontSize: '20px',
                    lineHeight: '1.25',
                  }}
                >
                  {e.title}
                </span>
                <span
                  style={{
                    flex: 'none',
                    fontSize: '15px',
                    fontWeight: '600',
                    padding: '4px 10px',
                    borderRadius: '14px',
                    background: e.bg,
                    color: e.fg,
                  }}
                >
                  {e.status}
                </span>
              </button>
            ))}
          </section>
        </aside>
      </main>
    </div>
  );
}
