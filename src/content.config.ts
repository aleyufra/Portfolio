import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

/**
 * Colección de posts del blog.
 * - `loader`: toma cada archivo .md de src/content/postCollection como una entrada;
 *   el nombre del archivo (sin extensión) pasa a ser el `id`, que se usa como slug en la URL.
 * - `schema`: valida el frontmatter de cada post con Zod. Si a un .md le falta un campo
 *   o tiene un tipo incorrecto, el build falla avisando qué archivo está mal.
 */
const postCollection = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/postCollection" }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        image: z.string().url(),
    })
});

export const collections = {
    postCollection
}