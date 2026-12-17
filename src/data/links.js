export const AIRBNB_URL = 'https://www.airbnb.com.co/rooms/1773974573696523051';

// Abre el anuncio con las fechas ya elegidas ('AAAA-MM-DD').
export const airbnbConFechas = (llegada, salida) => {
  const url = new URL(AIRBNB_URL);
  url.searchParams.set('check_in', llegada);
  url.searchParams.set('check_out', salida);
  return url.toString();
};
