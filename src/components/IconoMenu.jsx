// Ícono de hamburguesa o de cerrar (X).
export default function IconoMenu({ cerrar = false, size = 26 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    >
      <path d={cerrar ? 'M6 6L18 18M18 6L6 18' : 'M4 7H20M4 12H20M4 17H20'} />
    </svg>
  );
}
