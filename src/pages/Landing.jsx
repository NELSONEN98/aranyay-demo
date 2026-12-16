import Hero from '../components/Hero';
import Nido from '../components/Nido';
import Reserva from '../components/Reserva';
import Conservacion from '../components/Conservacion';
import Cafe from '../components/Cafe';
import Cuaderno from '../components/Cuaderno';
import Pinturas from '../components/Pinturas';
import Anfitrionas from '../components/Anfitrionas';
import Footer from '../components/Footer';

export default function Landing() {
  return (
    <div
      style={{
        width: '100%',
        background: '#E4EEEA',
        color: '#12302B',
        fontFamily: "'Figtree', sans-serif",
        fontSize: 18,
        lineHeight: 1.6,
        overflowX: 'clip',
      }}
    >
      <Hero />
      <Nido />
      <Reserva />
      <Conservacion />
      <Cafe />
      <Cuaderno />
      <Pinturas />
      <Anfitrionas />
      <Footer />
    </div>
  );
}
