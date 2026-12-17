import pintura1 from '../assets/img/pintura-1.jpg';
import pintura2 from '../assets/img/pintura-2.jpg';
import pintura3 from '../assets/img/pintura-3.jpg';
import pintura4 from '../assets/img/pintura-4.jpg';
import pintura5 from '../assets/img/pintura-5.jpg';

// Cada obra: su foto, su ficha y una descripción para lectores de pantalla (`alt`).
// `proporcion` es ancho dividido entre alto, medido de la foto real.
// `color`, `colorClaro` y `texto` solo se usan si una obra se queda sin `imagen`.
export const pinturas = [
  {
    id: 1,
    imagen: pintura1,
    alt: 'Copas de árboles altos vistas desde abajo, con el cielo claro en el centro',
    titulo: '[Título de la obra]',
    detalle: '[Autora], [técnica], [medidas]',
    proporcion: 535 / 693,
    color: '#6FA39A',
    colorClaro: '#C5DAD4',
    texto: '#0B211D',
  },
  {
    id: 2,
    imagen: pintura2,
    alt: 'Tronco de un árbol cubierto de musgo y flores blancas y amarillas, visto desde abajo',
    titulo: '[Título de la obra]',
    detalle: '[Autora], [técnica], [medidas]',
    proporcion: 736 / 1104,
    color: '#EBC469',
    colorClaro: '#F3E3B8',
    texto: '#3B2A10',
  },
  {
    id: 3,
    imagen: pintura3,
    alt: 'Bosque oscuro que se abre hacia un claro iluminado de verde',
    titulo: '[Título de la obra]',
    detalle: '[Autora], [técnica], [medidas]',
    proporcion: 947 / 1200,
    color: '#D98A7E',
    colorClaro: '#EFCFC9',
    texto: '#32100C',
  },
  {
    id: 4,
    imagen: pintura4,
    alt: 'Gato negro sentado junto a una vía de tren que atraviesa un túnel de árboles',
    titulo: '[Título de la obra]',
    detalle: '[Autora], [técnica], [medidas]',
    proporcion: 946 / 1417,
    color: '#8CC6C6',
    colorClaro: '#CBE4E4',
    texto: '#0B211D',
  },
  {
    id: 5,
    imagen: pintura5,
    alt: 'Gato negro sobre una señal roja de «END» en un bosque de noche, bajo una luna roja',
    titulo: '[Título de la obra]',
    detalle: '[Autora], [técnica], [medidas]',
    proporcion: 736 / 981,
    color: '#A9BE72',
    colorClaro: '#DAE3C0',
    texto: '#1C260A',
  },
];
