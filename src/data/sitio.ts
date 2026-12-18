// Textos de las secciones de la página. Se pueden editar acá sin tocar el diseño.

export const PASOS_A_MEDIDA = [
  {
    titulo: "Contanos tu idea",
    texto: "Mandanos una foto, un dibujo, las medidas o el archivo 3D (STL) de lo que necesitás.",
  },
  {
    titulo: "Te pasamos el presupuesto",
    texto: "Te decimos precio, material, color y cuánto tarda. Si hace falta, ajustamos el diseño con vos.",
  },
  {
    titulo: "Lo imprimimos y te lo entregamos",
    texto: "Cuando confirmás, lo imprimimos y coordinamos la entrega o el envío.",
  },
];

/**
 * Preguntas frecuentes.
 * Revisar: envíos y formas de pago están escritos de forma general hasta confirmar los datos del negocio.
 */
export const PREGUNTAS = [
  {
    pregunta: "¿Puedo pedir algo que no está en el catálogo?",
    respuesta:
      "Sí. Hacemos piezas a medida: repuestos, soportes, carteles, regalos o lo que necesites. Escribinos con tu idea y te pasamos un presupuesto.",
  },
  {
    pregunta: "¿Cuánto tarda un pedido?",
    respuesta:
      "Si el producto está listo para entregar, lo coordinamos enseguida. Si es a pedido, depende del tamaño de la pieza: en cada producto figura el tiempo de impresión estimado.",
  },
  {
    pregunta: "¿Hacen envíos?",
    respuesta:
      "Coordinamos la entrega o el envío por WhatsApp. El costo depende del destino y del tamaño del paquete, y te lo pasamos antes de confirmar.",
  },
  {
    pregunta: "¿Cómo se paga?",
    respuesta:
      "Aceptamos efectivo, transferencia bancaria, Mercado Pago, MODO, billeteras virtuales y tarjetas de débito y crédito. Al confirmar el pedido te pasamos los datos para pagar.",
  },
  {
    pregunta: "¿Qué materiales usan?",
    respuesta:
      "PLA para piezas decorativas y de interior; PETG para piezas que van al sol, al agua o que necesitan ser más resistentes; y TPU para piezas flexibles, como posavasos o fundas.",
  },
  {
    pregunta: "¿Puedo elegir el color?",
    respuesta:
      "Sí. Cada producto muestra los colores disponibles. Si buscás otro, consultanos y vemos si lo conseguimos.",
  },
];

/**
 * Medios de pago que se muestran en la página.
 * MAQUETA: son los más usados en Argentina. Borrá o agregá según lo que acepte el negocio.
 */
export const MEDIOS_PAGO = [
  { nombre: "Efectivo", detalle: "Al retirar o al recibir" },
  { nombre: "Transferencia", detalle: "Alias en Naranja X" },
  { nombre: "Mercado Pago", detalle: "Link de pago o QR" },
  { nombre: "MODO", detalle: "Desde la app de tu banco" },
  { nombre: "Billeteras virtuales", detalle: "Ualá, Naranja X y otras" },
  { nombre: "Débito y crédito", detalle: "Consultá cuotas" },
];

/**
 * Galería de trabajos realizados.
 * Para sumar uno: poné la foto en la carpeta public/trabajos/ y agregá una línea acá, por ejemplo:
 * { foto: "/trabajos/maceta-cliente.jpg", titulo: "Macetas para un vivero" },
 */
export const TRABAJOS: { foto: string; titulo: string }[] = [];

/**
 * Aviso de temporada (arriba de las categorías). Para sacarlo, poné activo: false.
 */
export const AVISO_TEMPORADA = {
  activo: true,
  titulo: "Regalos para estas fiestas",
  texto:
    "Llaveros con nombre, figuras, lámparas o una pieza a medida: un regalo que no se consigue en ningún otro lado. Pedí con tiempo, cada pieza se imprime para vos.",
  boton: "Ver regalos personalizados",
  enlace: "/segmento/personalizados",
  mensajeWhatsApp: "¡Hola! Quiero consultar por un regalo para las fiestas.",
};
