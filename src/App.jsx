import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Landing from './pages/Landing';
import PinturasPage from './pages/PinturasPage';
import EscribirPage from './pages/EscribirPage';

const TITULOS = {
  '/': 'Aranyay – Nido del Agua',
  '/pinturas': 'Pinturas de Makalen y Clara',
  '/escribir': 'Escribir en el cuaderno',
};

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.title = TITULOS[pathname] ?? TITULOS['/'];
  }, [pathname]);
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/pinturas" element={<PinturasPage />} />
      <Route path="/escribir" element={<EscribirPage />} />
      <Route path="*" element={<Landing />} />
    </Routes>
  );
}
