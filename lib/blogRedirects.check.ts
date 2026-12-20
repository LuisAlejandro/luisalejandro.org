/**
 * Self-check for retired blog URLs linked from published posts. Run inside the
 * app container:
 *   npx tsx lib/blogRedirects.check.ts
 */
import assert from "node:assert/strict";

import { legacyBlogRedirects } from "./blogRedirects";

const retiredUrls = [
  "/blog/category/arquitectura-de-inteligencia-artificial",
  "/blog/category/arquitectura-de-software-ia-d08534d0-90e4-11f1-a0fd-53332a76a106",
];

for (const source of retiredUrls) {
  const redirect = legacyBlogRedirects.find((entry) => entry.source === source);
  assert.ok(redirect, `missing legacy redirect for ${source}`);
  assert.notEqual(redirect.destination, source);
  assert.match(redirect.destination, /^\/blog(?:\/|$)/);
  assert.equal(redirect.permanent, true);
}

// The restored article must resolve through its own page, not the blog index.
assert.ok(
  !legacyBlogRedirects.some(
    ({ source }) =>
      source ===
      "/blog/posts/la-falacia-de-la-seguridad-humano-en-el-bucle-cuando-el-humano-es-el-eslabon-mas-debil"
  )
);

for (const suffix of ["", ".md"]) {
  const source = "/blog/category/ciberseguridad-y-desarrollo-de-ia" + suffix;
  const destination =
    "/blog/category/ciberseguridad-e-inteligencia-artificial" + suffix;
  assert.deepEqual(
    legacyBlogRedirects.find((rule) => rule.source === source),
    { source, destination, permanent: true }
  );
  assert.ok(!legacyBlogRedirects.some((rule) => rule.source === destination));
}

const topicTwin = legacyBlogRedirects.find(
  ({ source }) =>
    source ===
    "/blog/category/arquitectura-de-software-ia-d08534d0-90e4-11f1-a0fd-53332a76a106.md"
);
assert.equal(
  topicTwin?.destination,
  "/blog/category/arquitectura-de-software-ia.md"
);
assert.equal(topicTwin.permanent, true);

assert.equal(
  new Set(legacyBlogRedirects.map((entry) => entry.source)).size,
  legacyBlogRedirects.length,
  "legacy redirect sources must be unique"
);

console.log("blogRedirects: ok");
