export interface Faq {
    question: string;
    /** Párrafos de la respuesta */
    answer: string[];
}

export const faqs: Faq[] = [
    {
        question: "¿Cuánto cuesta?",
        answer: [
            "No tengo precios publicados, porque cada proyecto es distinto. Primero entiendo qué necesitás y después te paso una cotización. Lo conversamos por WhatsApp.",
        ],
    },
    {
        question: "¿Y si necesito algo que el sistema no hace?",
        answer: [
            "Lo desarrollo a medida, pensado solo para tu negocio. Las personalizaciones se cotizan aparte.",
        ],
    },
    {
        question: "¿Cuánto tarda en estar lista una web?",
        answer: [
            "Entre 1 y 3 semanas desde que tengo todo el material: textos, logo e imágenes. El plazo exacto depende de la complejidad del proyecto.",
        ],
    },
    {
        question: "¿Qué necesito para empezar mi web?",
        answer: [
            "Empiezo con un análisis de tu negocio. De tu parte, necesito los textos iniciales, el logo y las imágenes que tengas.",
            "Yo me ocupo del diseño y de la parte técnica, y te mantengo al tanto en cada etapa.",
        ],
    },
    {
        question: "¿La web tiene costo de mantenimiento? ¿Puedo manejarla yo?",
        answer: [
            "Sí a las dos. Las webs son autogestionables, así que podés actualizarlas vos cuando lo necesites.",
            "El mantenimiento es mensual y obligatorio, como una licencia: no entrego una web para que quede abandonada. Incluye las actualizaciones de la web y sus plugins, cambios menores de textos y fotos, seguridad y SEO. El hosting y el dominio corren por tu cuenta.",
        ],
    },
    {
        question: "¿Se ven bien en el celular? ¿Son rápidas y seguras?",
        answer: [
            "Sí. Se adaptan a cualquier pantalla y cargan rápido, algo que ayuda a que las visitas no se vayan y a posicionarte mejor en Google.",
            "Además, se entregan con protección contra ataques, y los formularios de contacto tienen filtro anti-spam.",
        ],
    },
];
