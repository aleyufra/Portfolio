/** Datos de contacto compartidos por los componentes del sitio. */
export const whatsappPhone = "5493884967506"; // +54 9 388 4967506

/** Link de WhatsApp con un mensaje precargado. */
export const whatsappHref = (message = "¡Hola Almar! Quiero consultar por un proyecto.") =>
    `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`;
