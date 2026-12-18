// Datos del negocio. Si cambiás algo acá, se actualiza en toda la página.

export const NEGOCIO = {
  nombre: "El Cosito 3D",
  /**
   * Número de WhatsApp con código de país, sin espacios ni "+".
   * 54 (Argentina) + 9 (celular) + característica + número.
   */
  whatsapp: "5493855720545",
  /** Teléfono como se muestra en la página */
  telefonoVisible: "385 572-0545",
  /**
   * Usuarios de redes sociales, sin la @. Las que queden vacías no se muestran.
   */
  redes: {
    instagram: "elcositoimpresiones3d",
    facebook: "",
    tiktok: "",
  },
  /** Datos para transferencias (el alias no es secreto: solo sirve para recibir plata). Vacío = no se muestra. */
  transferencia: {
    alias: "ELCOSITOIMPRESIONES",
    entidad: "Naranja X",
    titular: "Coronel Castellani Patricio Hernan",
  },
};

export function linkWhatsApp(mensaje: string) {
  const texto = encodeURIComponent(mensaje);
  return NEGOCIO.whatsapp ? `https://wa.me/${NEGOCIO.whatsapp}?text=${texto}` : `https://wa.me/?text=${texto}`;
}

export type Red = { id: "instagram" | "facebook" | "tiktok"; nombre: string; url: string; usuario: string };

/** Redes cargadas, con su enlace armado */
export function redesActivas(): Red[] {
  const { instagram, facebook, tiktok } = NEGOCIO.redes;
  const lista: Red[] = [];
  if (instagram) lista.push({ id: "instagram", nombre: "Instagram", url: `https://instagram.com/${instagram}`, usuario: `@${instagram}` });
  if (facebook) lista.push({ id: "facebook", nombre: "Facebook", url: `https://facebook.com/${facebook}`, usuario: facebook });
  if (tiktok) lista.push({ id: "tiktok", nombre: "TikTok", url: `https://tiktok.com/@${tiktok}`, usuario: `@${tiktok}` });
  return lista;
}
