/**
 * Punto único de entrada a GSAP para todo el sitio.
 *
 * Los plugins de GSAP hay que registrarlos una vez antes de usarlos; si cada componente
 * importara "gsap" por su cuenta, alguno podría olvidarse de registrar el plugin.
 * Por eso los componentes importan desde acá: `import { gsap, ScrollTrigger } from "@/scripts/gsap"`.
 *
 * - ScrollTrigger: animaciones atadas al scroll (pin, scrub, parallax).
 * - TextPlugin: permite animar el texto de un elemento con `{ text: "nuevo texto" }`
 *   (se usa en el mockup del catálogo para "tipear" el precio nuevo).
 * - ScrollToPlugin: scroll animado hasta un elemento (links del nav a /#servicios, etc.).
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollTrigger, TextPlugin, ScrollToPlugin);

export { gsap, ScrollTrigger };
