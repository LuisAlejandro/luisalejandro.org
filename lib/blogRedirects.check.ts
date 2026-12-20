/**
 * Self-check for retired blog URLs linked from published posts. Run inside the
 * app container:
 *   npx tsx lib/blogRedirects.check.ts
 */
import assert from "node:assert/strict";

import { legacyBlogRedirects } from "./blogRedirects";
import {
  oldArchitectureSlug,
  topicDescriptions,
  topicMoves,
  topicRedirect,
  topicTitle,
} from "./blogTopics";

const retiredUrls = [
  "/blog/category/arquitectura-de-inteligencia-artificial",
  "/blog/category/arquitectura-de-inteligencia-artificial.md",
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

assert.equal(topicMoves.size, 16);
assert.equal(topicDescriptions.size, 10);
assert.equal(
  topicTitle("digital-marketing", "Digital Marketing"),
  "Marketing para desarrolladores"
);
assert.equal(topicTitle("new-topic", "Nuevo"), "Nuevo");
for (const [source, { target, post }] of topicMoves) {
  assert.ok(topicDescriptions.has(target));
  assert.ok(!topicMoves.has(target));
  const after = [{ slug: post, categories: [{ slug: target }] }];
  const before = [{ slug: post, categories: [{ slug: source }] }];
  const html = topicRedirect(source, after);
  assert.ok(
    html === "/blog/category/" + target || html === "/blog/posts/" + post
  );
  for (const md of [false, true]) {
    const suffix = md ? ".md" : "";
    assert.equal(topicRedirect(source, [], md), undefined);
    assert.equal(topicRedirect(source, before, md), undefined);
    assert.equal(topicRedirect(source, [...after, ...before], md), undefined);
    assert.equal(
      topicRedirect(source, [{ ...after[0], slug: "wrong-post" }], md),
      undefined
    );
    assert.equal(topicRedirect(source, after, md), html + suffix);
    assert.ok(
      !legacyBlogRedirects.some(
        (rule) =>
          rule.source === html + suffix ||
          rule.source === "/blog/category/" + source + suffix
      )
    );
    if (source === "arquitectura-de-software-ia") {
      assert.equal(
        topicRedirect(oldArchitectureSlug, before, md),
        "/blog/category/" + source + suffix
      );
      assert.equal(
        topicRedirect(oldArchitectureSlug, after, md),
        html + suffix
      );
    }
  }
}
assert.equal(topicRedirect("unknown", []), undefined);

assert.equal(
  new Set(legacyBlogRedirects.map((entry) => entry.source)).size,
  legacyBlogRedirects.length,
  "legacy redirect sources must be unique"
);

console.log("blogRedirects: ok");
