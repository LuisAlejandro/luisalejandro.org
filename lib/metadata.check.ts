/**
 * Self-check for shared meta descriptions (no test runner in this repo).
 *   npx tsx lib/metadata.check.ts
 */
import assert from "node:assert/strict";

import { experience } from "@constants/constants";
import {
  MAX_DESCRIPTION_LENGTH,
  pageDescription,
  pageMeta,
} from "@lib/metadata";
import { truncateAtWord } from "@lib/plainText";

const siteDescription = `Venezuelan full-stack AI engineer with more than ${experience} years of remote experience in TypeScript, Python, Go and LLM integration. Open-source projects, agent tooling and a developer blog.`;

// The descriptions rendered by the shared metadata template on the audited
// pages. Every one must be capped at the SEO length limit.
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
    rendered.length > 0 && rendered.length <= MAX_DESCRIPTION_LENGTH,
    `description exceeds ${MAX_DESCRIPTION_LENGTH} characters (${rendered.length}): ${rendered}`
  );
  assert.equal(meta.openGraph?.description, rendered);
  assert.equal(meta.twitter?.description, rendered);
}

// Descriptions that already fit pass through unchanged.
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

// The truncation helper reserves room for the ellipsis in every case.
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

console.log("metadata: ok");
