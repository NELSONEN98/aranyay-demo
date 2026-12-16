const comilla = {
  fontFamily: "'Averia Serif Libre', serif",
  fontWeight: 700,
  fontSize: '1.5em',
  lineHeight: 0,
  verticalAlign: '-0.18em',
  color: '#B02C25',
};
// Texto entre comillas de color, para los extractos del cuaderno.
export default function Cita({ children }) {
  return (
    <>
      <span style={comilla}>“</span>
      {children}
      <span style={comilla}>”</span>
    </>
  );
}
