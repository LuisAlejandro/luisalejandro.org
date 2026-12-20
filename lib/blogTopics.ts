// Stable public paths. Display names do not change Cosmic category identities.
const names = new Map([
  ["digital-marketing", "Marketing para desarrolladores"],
  ["desarrollo-personal", "Opinión y notas del blog"],
]);

export const topicTitle = (slug: string, fallback: string) =>
  names.get(slug) ?? fallback;

export const topicDescriptions = new Map([
  [
    "inteligencia-artificial",
    "Compara modelos de lenguaje, aprende a ejecutarlos en local y calcula cuánto cuestan las consultas y los reintentos.",
  ],
  [
    "ingenieria-de-software",
    "Configura tu entorno de desarrollo, coordina agentes de código y comprueba sus cambios antes de integrarlos al repositorio.",
  ],
  [
    "desarrollo-de-software",
    "Aprende a trabajar con Git, enviar parches y resolver tareas de programación con ejemplos en Python y Go.",
  ],
  [
    "desarrollo-frontend",
    "Diseña interfaces y revisa cómo se ven y se comportan en el navegador, desde la tipografía animada hasta los gráficos SVG.",
  ],
  [
    "digital-marketing",
    "Comparte tus proyectos sin perder tu voz. Aprende a preparar anuncios de versiones y automatizar publicaciones desde la terminal.",
  ],
  [
    "devops",
    "Prepara imágenes Docker, reduce el tamaño de tus builds y decide cuándo conviene desplegar tus servicios en Kubernetes.",
  ],
  [
    "administracion-de-sistemas-linux",
    "Encuentra el paquete que contiene un archivo, revisa qué puedes eliminar en Debian o Ubuntu e identifica un disco USB antes de usarlo.",
  ],
  [
    "ciberseguridad-e-inteligencia-artificial",
    "Decide qué puede hacer un agente de IA por su cuenta, cómo aislarlo y cuándo pedir autorización antes de tocar archivos o publicar cambios.",
  ],
  [
    "desarrollo-personal",
    "Reflexiones sobre tecnología, creatividad y criterio propio, junto con las novedades de este blog.",
  ],
  [
    "trading-algoritmico",
    "Instala Freqtrade con Docker, configura tu primer bot y prueba una estrategia antes de arriesgar dinero real.",
  ],
]);

// Only retire an empty topic after its known post has arrived at the target.
// A restored or newly populated topic must win over the migration fallback.
export const topicMoves = new Map([
  [
    "inteligencia-artificial-para-desarrolladores",
    {
      target: "inteligencia-artificial",
      post: "que-es-claude-guia-para-desarrolladores-y-equipos-api-vs-pro-max-y-team",
    },
  ],
  [
    "evaluacion-de-modelos-de-ia",
    {
      target: "inteligencia-artificial",
      post: "cinco-cuantizaciones-el-mismo-puntaje-por-que-tu-benchmark-estandar-no-distingue-nada-y-como-armar-uno-agentico",
    },
  ],
  [
    "finops-y-gestion-de-costos-de-ia",
    {
      target: "inteligencia-artificial",
      post: "tu-suscripcion-de-20-no-es-el-costo-el-costo-real-es-el-reintento-que-nadie-mide",
    },
  ],
  [
    "inteligencia-artificial-y-desarrollo-de-software",
    {
      target: "inteligencia-artificial",
      post: "agentes-de-codigo-locales-con-modelos-de-30b-el-fin-de-la-dependencia-de-apis-cloud-para-codificar",
    },
  ],
  [
    "arquitectura-de-software-ia",
    {
      target: "inteligencia-artificial",
      post: "de-ai-first-a-cost-aware-como-evitar-que-los-tokens-rompan-tu-presupuesto",
    },
  ],
  [
    "ingenieria-de-ia",
    {
      target: "inteligencia-artificial",
      post: "kv-cache-quantization-el-nuevo-cuello-de-botella-para-correr-agentes-de-ia-en-local-y-como-medirlo",
    },
  ],
  [
    "desarrollo-de-software-con-ia",
    {
      target: "ingenieria-de-software",
      post: "claude-code-en-espanol-que-es-instalacion-en-terminal-cli-claudemd-hooks-y-casos-reales",
    },
  ],
  [
    "desarrollo-de-software-e-inteligencia-artificial",
    {
      target: "ingenieria-de-software",
      post: "harness-engineering-por-que-la-arquitectura-del-agente-importa-mas-que-el-modelo",
    },
  ],
  [
    "lenguajes-de-programacion",
    {
      target: "desarrollo-de-software",
      post: "go-golang-que-es-el-lenguaje-de-programacion-y-por-que-usarlo-en-backend-y-agentes-de-ia",
    },
  ],
  [
    "ingenieria-de-software-e-ia",
    {
      target: "desarrollo-frontend",
      post: "tu-agente-escribe-svg-a-ciegas-el-bucle-de-percepcion-que-le-falta-a-claude-code-y-cursor",
    },
  ],
  [
    "auditoria-de-diseno-ui-para-ia",
    {
      target: "desarrollo-frontend",
      post: "el-buen-gusto-no-escala-como-auditar-la-deriva-visual-de-tu-agente-antes-del-merge",
    },
  ],
  [
    "desarrollo-creativo",
    {
      target: "desarrollo-frontend",
      post: "la-estructura-como-herramienta-emocional-no-plantilla-lo-que-el-songwriting-le-ensena-a-tu-codigo",
    },
  ],
  [
    "desarrollo-de-software-y-automatizacion",
    {
      target: "digital-marketing",
      post: "agoras-python-cli-software-libre-para-automatizar-tus-redes-desde-la-terminal",
    },
  ],
  [
    "seguridad-de-agentes-de-ia",
    {
      target: "ciberseguridad-e-inteligencia-artificial",
      post: "el-agente-que-borro-600-gb-como-acotar-el-radio-de-dano-de-tu-ia-en-el-disco",
    },
  ],
  [
    "inteligencia-artificial-y-tecnologia",
    {
      target: "desarrollo-personal",
      post: "nano-banana-pro-el-vertigo-de-las-imagenes-ia-indistinguibles-y-el-fin-de-la-nostalgia-real",
    },
  ],
  ["social", { target: "desarrollo-personal", post: "nuevo-blog" }],
]);

export const oldArchitectureSlug =
  "arquitectura-de-software-ia-d08534d0-90e4-11f1-a0fd-53332a76a106";

export function topicRedirect(
  slug: string,
  rows: { slug: string; categories: { slug: string }[] }[],
  markdown = false
) {
  const source =
    slug === oldArchitectureSlug ? "arquitectura-de-software-ia" : slug;
  const move = topicMoves.get(source);
  if (!move) return;
  const hasSource = rows.some((row) =>
    row.categories.some((c) => c.slug === source)
  );
  const suffix = markdown ? ".md" : "";
  if (hasSource)
    return slug === source ? undefined : "/blog/category/" + source + suffix;
  const moved = rows.some(
    (row) =>
      row.slug === move.post &&
      row.categories.some((c) => c.slug === move.target)
  );
  if (!moved) return;
  // These old labels describe a wider or different subject than the new archive.
  // Preserve their sole resource rather than redirecting to an unrelated index.
  const direct = [
    "social",
    "inteligencia-artificial-y-tecnologia",
    "desarrollo-de-software-y-automatizacion",
    "ingenieria-de-software-e-ia",
  ].includes(source);
  return (
    (direct ? "/blog/posts/" + move.post : "/blog/category/" + move.target) +
    suffix
  );
}
