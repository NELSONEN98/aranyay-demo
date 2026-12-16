import { useEffect, useState } from 'react';

// La barra aparece al subir y se esconde al bajar, siempre que se haya pasado el umbral.
// Ignora movimientos pequeños para que no parpadee con el rebote del scroll en el celular.
export function useBarraVisible(umbral = 200, tolerancia = 6) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ultimoY = window.scrollY;
    let pendiente = false;

    const actualizar = () => {
      pendiente = false;
      const y = window.scrollY;
      const delta = y - ultimoY;
      if (y < umbral) {
        setVisible(false);
        ultimoY = y;
        return;
      }
      if (Math.abs(delta) < tolerancia) return;
      setVisible(delta < 0);
      ultimoY = y;
    };

    const alHacerScroll = () => {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(actualizar);
    };

    window.addEventListener('scroll', alHacerScroll, { passive: true });
    return () => window.removeEventListener('scroll', alHacerScroll);
  }, [umbral, tolerancia]);

  return visible;
}
