import assert from "node:assert/strict";

import { MAX_TITLE_LENGTH, pageMeta, pageTitle } from "@lib/metadata";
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

console.log("metadata: ok");
