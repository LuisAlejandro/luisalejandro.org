/**
 * Self-check for shared metadata (no test runner in this repo).
 *   npx tsx lib/metadata.check.ts
 */
import assert from "node:assert/strict";

import { experience } from "@constants/constants";
import {
  MAX_DESCRIPTION_LENGTH,
  MAX_TITLE_LENGTH,
  MIN_DESCRIPTION_LENGTH,
  pageDescription,
  pageMeta,
  pageTitle,
} from "@lib/metadata";
import { discoveryLinks, twinMarkdownHeaders } from "@lib/markdown/twinHeaders";
import { truncateAtWord } from "@lib/plainText";

const origin = "https://example.org";
for (const [path, expected] of [
  [[], "/"],
  [["index"], "/"],
  [["blog", "posts", "index"], "/blog/posts/index"],
  [["blog", "category", "a>b"], "/blog/category/a%3Eb"],
] as [string[], string][]) {
  assert.equal(
    twinMarkdownHeaders(origin, path).Link,
    `${discoveryLinks}, <${origin}${expected}>; rel="canonical"`
  );
}

// Titles rendered through the shared metadata template must stay within the
// SEO length limit.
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

const shortTitle = "Contact | Luis Alejandro";
assert.equal(pageTitle(shortTitle), shortTitle);
assert.equal(
  pageMeta({ title: shortTitle, description: "d", path: "/contact" }).title,
  shortTitle
);

const longWordTitle = "x".repeat(100);
assert.equal(
  Array.from(truncateAtWord(longWordTitle, MAX_TITLE_LENGTH)).length,
  MAX_TITLE_LENGTH
);
assert.ok(truncateAtWord(longWordTitle, MAX_TITLE_LENGTH).endsWith("…"));

// Short descriptions are extended to clear the minimum without exceeding max.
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

// Descriptions between the floor and ceiling pass through unchanged.
const adequate =
  "Acá te enseñamos como identificar la ruta en el sistema de un Disco USB.";
assert.equal(adequate.length, 72);
assert.equal(pageDescription(adequate, body), adequate);
assert.equal(
  pageMeta({ title: "Tip", description: adequate, path: "/x" }).description,
  adequate
);

const shortDescription =
  "A brief, a call or a plain email. Remote full-stack and AI engineering work; I reply within 3 business days.";
assert.equal(pageDescription(shortDescription), shortDescription);
assert.equal(
  pageMeta({
    title: "Contact",
    description: shortDescription,
    path: "/contact",
  }).description,
  shortDescription
);

// Long descriptions are capped at MAX_DESCRIPTION_LENGTH.
const siteDescription = `Venezuelan full-stack AI engineer with more than ${experience} years of remote experience in TypeScript, Python, Go and LLM integration. Open-source projects, agent tooling and a developer blog.`;
const longDescriptions = [
  siteDescription,
  "Senior full-stack engineer in Venezuela with 16+ years shipping production web apps. Now at Shokworks, building AI products in TypeScript, React, Next.js, and Python.",
  "Blog de desarrollo de software por ingeniero venezolano. Tutoriales de TypeScript, Python, Golang. Consejos de trabajo remoto, insights de código abierto y descubrimientos tecnológicos.",
  "Explore all blog categories and topics. Find posts about software development, programming tutorials, remote work insights, and technology discoveries organized by category.",
  "A project archive of web products, developer tools, automation, and open-source work by Luis Alejandro. Explore the original screenshots, technologies, and project stories.",
  "A writing system that turns a one-line premise into a published, sourced article: specialized agents for research, drafting, fact-grounding and a de-AI editing pass, then CMS publishing and a social queue.",
  "An automated trading research loop over Freqtrade: hyperopt in five walk-forward passes, a Calmar-based overfit gate, nine historical stress regimes and an agent pair that proposes each change. It traded real money.",
  "Mash is a desktop workspace for AI-assisted coding: a terminal, editor and coding agents in one app with every tool pinned. Built after Cursor blocked Venezuelan IPs.",
  "Tetra is a two-host agent incubator: one machine researches and synthesises, the other implements through a six-stage pipeline, and Discord is the bus where a single human approves the work.",
  "Rebuilding Wheel The World's CI/CD pipeline with Docker and GitHub Actions: deploys from 40 to 10 minutes, tests from 20 to 5 minutes, images from 1.5GB to 200MB.",
];

for (const description of longDescriptions) {
  assert.ok(description.length > MAX_DESCRIPTION_LENGTH);
  const meta = pageMeta({
    title: "A page",
    description,
    path: "/about",
  });
  assert.equal(typeof meta.description, "string");
  const rendered = meta.description as string;
  assert.ok(
    rendered.length >= MIN_DESCRIPTION_LENGTH &&
      rendered.length <= MAX_DESCRIPTION_LENGTH,
    `description out of bounds (${rendered.length}): ${rendered}`
  );
  assert.equal(meta.openGraph?.description, rendered);
  assert.equal(meta.twitter?.description, rendered);
}

const longWord = "x".repeat(200);
assert.equal(
  Array.from(truncateAtWord(longWord, MAX_DESCRIPTION_LENGTH)).length,
  MAX_DESCRIPTION_LENGTH
);
assert.ok(truncateAtWord(longWord, MAX_DESCRIPTION_LENGTH).endsWith("…"));
assert.equal(
  pageDescription("x".repeat(MAX_DESCRIPTION_LENGTH)).length,
  MAX_DESCRIPTION_LENGTH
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
