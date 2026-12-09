import type { ImageMetadata } from "astro";
import tqDesktopInicio from "@/assets/projects/three-queens/desktop-inicio.png";
import tqDesktopCatalogo from "@/assets/projects/three-queens/desktop-catalogo.png";
import tqMobileInicio from "@/assets/projects/three-queens/movil-inicio.png";
import tqMobileCatalogo from "@/assets/projects/three-queens/movil-catalogo.png";
import rsDesktopInicio from "@/assets/projects/rosalu/desktop-inicio.png";
import rsDesktopCatalogo from "@/assets/projects/rosalu/desktop-catalogo.png";
import rsMobileInicio from "@/assets/projects/rosalu/movil-inicio.png";
import rsMobileCatalogo from "@/assets/projects/rosalu/movil-catalogo.png";

export interface Screenshot {
    src: ImageMetadata;
    alt: string;
}

export interface Project {
    slug: string;
    /** true si es una propuesta (no un trabajo entregado a un cliente): se marca con una etiqueta */
    proposal?: boolean;
    category: string;
    name: string;
    summary: string;
    challenge: string;
    solution: string;
    features: string[];
    benefits: string[];
    url: string;
    /** Capturas que se alternan con una transición dentro de cada marco */
    screens: {
        desktop: Screenshot[];
        mobile: Screenshot[];
    };
}

export const projects: Project[] = [
    {
        slug: "three-queens",
        category: "Catálogo online · Pedidos por WhatsApp",
        name: "Three Queens Calzados",
        summary: "Catálogo online para una tienda de calzado que vendía solo a través de Facebook.",
        challenge:
            "Three Queens es un emprendimiento minorista de calzado cuya única vidriera digital eran sus publicaciones en Facebook. Los productos quedaban dispersos entre posteos, los clientes tenían que preguntar uno por uno por talles y precios, y cada venta arrancaba con una larga cadena de mensajes.",
        solution:
            "Una tienda web propia que reúne todo el catálogo en un solo lugar, con precios y talles siempre visibles, y un carrito que envía el pedido armado directo a WhatsApp, donde se coordina y se cierra la venta.",
        features: [
            "Catálogo centralizado con precio y talles disponibles por modelo",
            "Carrito para armar el pedido en pocos clics",
            "Pedido enviado por WhatsApp con el detalle listo para confirmar",
            "Diseño adaptable, pensado primero para el celular",
        ],
        benefits: ["Menos consultas repetidas", "Compra más ágil", "Presencia propia, más allá de las redes"],
        url: "https://threequeens.aleyufra.workers.dev",
        screens: {
            desktop: [
                {
                    src: tqDesktopInicio,
                    alt: "Inicio del sitio de Three Queens Calzados en computadora: logo de la marca, botones Ver catálogo y Escribinos, y una foto de zapatillas.",
                },
                {
                    src: tqDesktopCatalogo,
                    alt: "Catálogo en computadora: filtros por público, talle y color, y una grilla de calzados con nombre y precio.",
                },
            ],
            mobile: [
                {
                    src: tqMobileInicio,
                    alt: "Inicio del sitio de Three Queens Calzados en celular, con acceso al carrito y al catálogo.",
                },
                {
                    src: tqMobileCatalogo,
                    alt: "Catálogo en celular: categorías, filtros y tarjetas de calzados con precio.",
                },
            ],
        },
    },
    {
        slug: "rosalu",
        proposal: true,
        category: "E-commerce · Venta mayorista",
        name: "Rosalu Mayorista",
        summary: "Propuesta de tienda online con pago integrado para un local mayorista de ropa, juguetería y bazar.",
        challenge:
            "Rosalu es un local mayorista en el centro de San Salvador de Jujuy que vende ropa, juguetería y artículos de bazar desde 3 unidades. Aunque tiene local a la calle, no cuenta con presencia online propia: vende a través de Instagram, Facebook y WhatsApp, con el surtido repartido entre publicaciones y cada precio o disponibilidad respondido a mano, mensaje por mensaje.",
        solution:
            "Un catálogo online con todo el surtido organizado por rubro, buscador y filtros, donde el cliente pueda armar su pedido mayorista y pagarlo en el momento con Mercado Pago, o coordinarlo por WhatsApp. Los productos y precios del sitio son de muestra.",
        features: [
            "Catálogo por rubro con buscador y filtros por precio y disponibilidad",
            "Carrito con compra mínima de 3 productos, surtidos como quiera el cliente",
            "Pago online integrado con Checkout Pro de Mercado Pago",
            "Información del local, horarios y canal directo por WhatsApp",
        ],
        benefits: ["Cobro online al instante", "Pedidos mayoristas más simples", "Todo el surtido a la vista"],
        url: "https://rosalumayorista.aleyufra.workers.dev",
        screens: {
            desktop: [
                {
                    src: rsDesktopInicio,
                    alt: "Inicio del sitio de Rosalu: cartel de precio mayorista desde 3 unidades, productos destacados y beneficios del local.",
                },
                {
                    src: rsDesktopCatalogo,
                    alt: "Catálogo de Rosalu en computadora: filtros por rubro, precio y disponibilidad, buscador y grilla de productos con precio.",
                },
            ],
            mobile: [
                {
                    src: rsMobileInicio,
                    alt: "Inicio de Rosalu en celular: cartel de precio mayorista desde 3 unidades, botones Ver catálogo y Dónde estamos, y horarios del local.",
                },
                {
                    src: rsMobileCatalogo,
                    alt: "Catálogo de Rosalu en celular, con buscador, filtros y productos con precio.",
                },
            ],
        },
    },
];
