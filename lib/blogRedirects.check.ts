/**
 * Self-check for retired blog URLs linked from published posts. Run inside the
 * app container:
 *   npx tsx lib/blogRedirects.check.ts
 */
import assert from "node:assert/strict";

import { legacyBlogRedirects } from "./blogRedirects";

const retiredUrls = [
  "/blog/posts/la-falacia-de-la-seguridad-humano-en-el-bucle-cuando-el-humano-es-el-eslabon-mas-debil",
  "/blog/category/arquitectura-de-inteligencia-artificial",
];

for (const source of retiredUrls) {
  const redirect = legacyBlogRedirects.find((entry) => entry.source === source);
  assert.ok(redirect, `missing legacy redirect for ${source}`);
  assert.notEqual(redirect.destination, source);
  assert.match(redirect.destination, /^\/blog(?:\/|$)/);
  assert.equal(redirect.permanent, true);
}

assert.equal(
  new Set(legacyBlogRedirects.map((entry) => entry.source)).size,
  legacyBlogRedirects.length,
  "legacy redirect sources must be unique"
);

console.log("blogRedirects: ok");
