/** Navegación y redes compartidas por el header y el footer. */

export const navLinks = [
    { label: "Inicio", href: "/" },
    { label: "Servicios", href: "/#servicios" },
    { label: "Proyectos", href: "/#proyectos" },
    { label: "Quién soy", href: "/#quien-soy" },
    { label: "Preguntas", href: "/#preguntas" },
    { label: "Contacto", href: "/#contacto" },
];

export type SocialId = "linkedin" | "github" | "tiktok" | "instagram";

// TODO: completar con los links reales de cada red
export const socials: { id: SocialId; label: string; href: string }[] = [
    { id: "linkedin", label: "LinkedIn", href: "#" },
    { id: "github", label: "GitHub", href: "#" },
    { id: "tiktok", label: "TikTok", href: "#" },
    { id: "instagram", label: "Instagram", href: "#" },
];
