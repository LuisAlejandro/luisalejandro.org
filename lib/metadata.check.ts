/**
 * Self-check for shared metadata (no test runner in this repo).
 *   npx tsx lib/metadata.check.ts
 */
import assert from "node:assert/strict";

import {
  MAX_DESCRIPTION_LENGTH,
  MAX_TITLE_LENGTH,
  MIN_DESCRIPTION_LENGTH,
  pageDescription,
  pageMeta,
  pageTitle,
} from "@lib/metadata";
import { truncateAtWord } from "@lib/plainText";

// Titles rendered through the shared metadata template must stay within the
// SEO length limit. These cover the shared blog layout, category pages and a
// long post title, including the brand suffix each one appends.
const titles = [
  "Blog | Luis Alejandro - Desarrollo de Software & Insights de Trabajo Remoto",
  "Ciberseguridad e Inteligencia Artificial | Blog de Luis Alejandro",
  "Desarrollo de Software e Inteligencia Artificial | Blog de Luis Alejandro",
  "Desarrollo de Software y Automatización | Blog de Luis Alejandro",
  "Inteligencia Artificial y Desarrollo de Software | Blog de Luis Alejandro",
  "El agente dice que terminó: cómo separar lo reportado de lo verificado en tu repositorio | Blog de Luis Alejandro",
];

for (const title of titles) {
  const meta = pageMeta({
    title,
    description: "A description.",
    path: "/blog",
  });
  assert.equal(typeof meta.title, "string");
  const rendered = meta.title as string;
  assert.ok(
    rendered.length > 0 && rendered.length <= MAX_TITLE_LENGTH,
    `title exceeds ${MAX_TITLE_LENGTH} characters (${rendered.length}): ${rendered}`
  );
  assert.equal(meta.openGraph?.title, rendered);
  assert.equal(meta.twitter?.title, rendered);
}

// Short titles are untouched, so content is only trimmed when needed.
const shortTitle = "Contact | Luis Alejandro";
assert.equal(pageTitle(shortTitle), shortTitle);
assert.equal(
  pageMeta({ title: shortTitle, description: "d", path: "/contact" }).title,
  shortTitle
);

// The truncation helper reserves room for the ellipsis in every case.
const longWord = "x".repeat(100);
assert.equal(
  Array.from(truncateAtWord(longWord, MAX_TITLE_LENGTH)).length,
  MAX_TITLE_LENGTH
);
assert.ok(truncateAtWord(longWord, MAX_TITLE_LENGTH).endsWith("…"));

// The two audited pages render these strings today. The shared template has
// to bring both up to the minimum without pushing them over the maximum.
const social = pageMeta({
  title: "Social | Blog de Luis Alejandro",
  description: "Latest: Nuevo blog",
  path: "/blog/category/social",
  locale: "es_VE",
});
const socialDescription = social.description as string;
assert.equal(typeof socialDescription, "string");
assert.ok(
  socialDescription.length >= MIN_DESCRIPTION_LENGTH &&
    socialDescription.length <= MAX_DESCRIPTION_LENGTH,
  `social description length ${socialDescription.length}: ${socialDescription}`
);
assert.ok(socialDescription.startsWith("Latest: Nuevo blog"));
assert.equal(social.openGraph?.description, socialDescription);
assert.equal(social.twitter?.description, socialDescription);
// The title's brand suffix must stay out of the description. Copying it in
// is its own templated-metadata finding.
assert.equal(socialDescription.includes("Blog de Luis Alejandro"), false);

const body =
  "Luego de mi ultimo post en 2019 en mi viejo blog Hunting Bears, pues muchas cosas han pasado. Nos han pasado. Podrá ser sugestión pero lo macro parece representar lo micro.";
const postDescription = pageDescription("Nuevo blog!", body);
assert.ok(
  postDescription.length >= MIN_DESCRIPTION_LENGTH &&
    postDescription.length <= MAX_DESCRIPTION_LENGTH,
  `post description length ${postDescription.length}: ${postDescription}`
);
assert.ok(postDescription.startsWith("Nuevo blog!"));
assert.ok(postDescription.includes("Hunting Bears"));
assert.notEqual(postDescription, socialDescription);

// Descriptions that already clear the floor stay verbatim, including ones
// over the maximum. Shortening those is a separate fix.
const adequate =
  "Acá te enseñamos como identificar la ruta en el sistema de un Disco USB.";
assert.equal(adequate.length, 72);
assert.equal(pageDescription(adequate, body), adequate);
assert.equal(
  pageMeta({ title: "Tip", description: adequate, path: "/x" }).description,
  adequate
);

const long =
  "Venezuelan full-stack AI engineer with more than 17 years of remote experience in TypeScript, Python, Go and LLM integration. Open-source projects, agent tooling and a developer blog.";
assert.ok(long.length > MAX_DESCRIPTION_LENGTH);
assert.equal(
  pageMeta({ title: "Home", description: long, path: "/" }).description,
  long
);

const almost = "x".repeat(MIN_DESCRIPTION_LENGTH - 1);
const extended = pageDescription(almost);
assert.ok(extended.startsWith(almost));
assert.ok(
  extended.length >= MIN_DESCRIPTION_LENGTH &&
    extended.length <= MAX_DESCRIPTION_LENGTH,
  `extended length ${extended.length}: ${extended}`
);

console.log("metadata: ok");
