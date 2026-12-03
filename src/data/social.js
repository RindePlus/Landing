// Canales sociales y de contacto compartidos por footer, CTA final,
// sección de Instagram y botones de WhatsApp.
export const INSTAGRAM_URL = 'https://www.instagram.com/rindeplus/';
export const INSTAGRAM_HANDLE = '@rindeplus';
export const EMAIL = 'inforindeplus@gmail.com';
export const ADDRESS = 'Concejal Lorusso 762, Alta Gracia, Córdoba, Argentina';
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;
// El mensaje precargado sale del diccionario del idioma activo
// (dict.whatsapp.message).
export const whatsappUrl = (message) =>
  `https://wa.me/5493564593446?text=${encodeURIComponent(message)}`;
