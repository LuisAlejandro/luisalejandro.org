/**
 * Self-check for the blog's derived data and article renderer (no test runner
 * in this repo). Run inside the app container:
 *   npx tsx lib/blogArchive.check.ts
 */
import assert from "node:assert/strict";

import {
  buildArchive,
  entryNumber,
  formatPostDate,
  groupByYear,
  nextOlder,
  readingMinutes,
  relatedPosts,
  type CosmicPost,
} from "./blogArchive";
import {
  accentInsensitivePattern,
  MAX_SEARCH_QUERY_LENGTH,
} from "./searchQuery";
import {
  generateBlogBreadcrumbJsonLd,
  generateBlogJsonLd,
  generateBlogPostingJsonLd,
  toJsonLdScript,
} from "./structuredData";

const post = (
  slug: string,
  date: string,
  category?: string,
  words = 50,
  hero?: { url?: string; imgix_url?: string }
): CosmicPost => ({
  id: slug,
  slug,
  title: `Title ${slug}`,
  created_at: date,
  metadata: {
    hero,
    teaser: "**Bold** teaser",
    content: Array(words).fill("palabra").join(" "),
    categories: category ? [{ slug: category, title: `Old ${category}` }] : [],
  },
});

const archive = buildArchive(
  [
    post("a", "2025-01-01T00:00:00Z", "dev", 50, {
      url: "https://cdn/x.jpg",
      imgix_url: "https://imgix/x.jpg",
    }),
    post("c", "2026-03-01T00:00:00Z", "dev", 50, { url: "https://cdn/y.jpg" }),
    post("b", "2025-06-01T00:00:00Z", "ops"),
    post("d", "2025-07-01T00:00:00Z", "gone"),
    post("e", "2026-01-01T00:00:00Z"),
  ],
  [
    { slug: "dev", title: "Dev", content: "" },
    { slug: "ops", title: "Ops", content: "<p>Running things.</p>" },
    { slug: "empty", title: "Empty" },
  ]
);

// Years, newest first, newest first inside each year.
assert.deepEqual(
  groupByYear(archive.rows).map((g) => [g.year, g.rows.map((r) => r.slug)]),
  [
    ["2026", ["c", "e"]],
    ["2025", ["d", "b", "a"]],
  ]
);

// Entry numbers: oldest is #1, newest equals the total.
assert.equal(archive.rows.at(-1)?.number, 1);
assert.equal(archive.rows[0].number, archive.rows.length);

// Titles come from the category list (renames), counts from posts; empty
// categories never appear; a category missing from the list keeps its
// embedded title; uncategorized posts stay in the archive.
assert.deepEqual(
  archive.topics.map((t) => [t.slug, t.title, t.count]),
  [
    ["dev", "Dev", 2],
    ["gone", "Old gone", 1],
    ["ops", "Ops", 1],
  ]
);
assert.equal(archive.rows.find((r) => r.slug === "e")?.category, undefined);

// Description: the category's own text, else its newest post.
assert.equal(
  archive.topics.find((t) => t.slug === "ops")?.description,
  "Running things."
);
assert.equal(
  archive.topics.find((t) => t.slug === "dev")?.description,
  "Último artículo: Title c"
);

// Specs, teaser, reading time, next post.
assert.deepEqual(archive.specs, {
  entries: 5,
  words: 250,
  since: "2025",
  last: "2026-03-01T00:00:00Z",
});
assert.equal(archive.rows[0].teaser, "Bold teaser");
assert.equal(archive.rows[0].cover, "https://cdn/y.jpg");
assert.equal(
  archive.rows.find((r) => r.slug === "a")?.cover,
  "https://imgix/x.jpg"
);
assert.equal(archive.rows.find((r) => r.slug === "b")?.cover, undefined);
assert.equal(readingMinutes(50), 1);
assert.equal(readingMinutes(1593), 8);
assert.equal(nextOlder(archive.rows, "c")?.slug, "e");
assert.equal(nextOlder(archive.rows, "a")?.slug, "c");
assert.equal(nextOlder(archive.rows, "missing"), undefined);

// A post in two topics belongs to both archives and both counts.
const twoTopics: CosmicPost = {
  id: "m",
  slug: "m",
  title: "Two topics",
  created_at: "2026-05-05T00:00:00Z",
  metadata: {
    teaser: "both",
    content: "palabra",
    categories: [
      { slug: "x", title: "Old x" },
      { slug: "y", title: "Old y" },
    ],
  },
};
const multi = buildArchive(
  [twoTopics],
  [
    { slug: "x", title: "X" },
    { slug: "y", title: "Y" },
  ]
);
assert.deepEqual(
  multi.topics.map((t) => t.slug),
  ["x", "y"]
);

const empty = buildArchive([]);
assert.deepEqual(empty.rows, []);
assert.equal(empty.topics.length, 0);
assert.deepEqual(empty.specs, {
  entries: 0,
  words: 0,
  since: "",
  last: undefined,
});

assert.equal(entryNumber(1), "#001");
assert.equal(entryNumber(1234), "#1234");
assert.equal(formatPostDate("2026-03-01T00:00:00Z").length > 0, true);
assert.equal(formatPostDate("not-a-date"), "");

console.log("blogArchive: ok");

// Article renderer.
const run = async () => {
  const { markdownToArticle } = await import("./markdownToHtml");
  const { html, toc } = await markdownToArticle(
    [
      "## ¿Qué es esto?",
      "### Paso",
      "### Paso",
      '<span class="figure figure-right-40" data-figure-src="https://cdn.example/a.jpg" data-figure-href="https://imgix.example/a.jpg" data-figure-alt="Diagrama &quot;x&quot;"></span>',
      '<span class="figure" data-figure-src="https://cdn.example/b.jpg"></span>',
      "```ts\nconst a = 1;\n```",
      '```\n<script>alert(1)</script> & "q"\n```',
      "| a | b |\n| - | - |\n| 1 | 2 |",
    ].join("\n\n")
  );
  assert.deepEqual(toc, [
    { id: "que-es-esto", text: "¿Qué es esto?", depth: 2 },
    { id: "paso", text: "Paso", depth: 3 },
    { id: "paso-2", text: "Paso", depth: 3 },
  ]);
  assert.match(html, /<h2 id="que-es-esto">/);
  assert.match(
    html,
    /<figure class="site-fig site-fig--right-40"><img src="https:\/\/imgix.example\/a.jpg" alt="Diagrama &quot;x&quot;"/
  );
  assert.match(html, /fig\. 01 · Diagrama/);
  assert.match(
    html,
    /<figure class="site-fig site-fig--100"><img src="https:\/\/cdn.example\/b.jpg" alt=""/
  );
  assert.match(html, /<figcaption class="site-note">fig\. 02<\/figcaption>/);
  assert.match(
    html,
    /<div class="site-prose__scroll"[^>]*role="region"[^>]*tabindex="0">/
  );
  assert.match(html, /<code class="hljs language-ts">.*hljs-keyword/s);
  // Unlabelled fences are escaped, not injected: no raw script tag survives.
  assert.doesNotMatch(html, /<script>alert/);
  assert.match(
    html,
    /&lt;script&gt;alert\(1\)&lt;\/script&gt; &amp; &quot;q&quot;/
  );
  assert.match(
    html,
    /<div class="site-prose__table"[^>]*role="region"[^>]*><table>/
  );
  assert.deepEqual((await markdownToArticle("Solo texto.")).toc, []);

  // A figure marker with no image must not emit an empty src.
  const noSrc = await markdownToArticle(
    '<span class="figure figure-right-40" data-figure-alt="x"></span>'
  );
  assert.doesNotMatch(noSrc.html, /src=""/);

  // A heading with inline HTML keeps its full label and a stable id.
  const inline = await markdownToArticle("## ¿Qué es <em>Docker</em>?");
  assert.equal(inline.toc[0].text, "¿Qué es Docker?");
  assert.equal(inline.toc[0].id, "que-es-docker");
  // Authored content can start at h3 or skip a level. The page owns the only
  // h1, so the body levels are remapped onto consecutive levels from h2.
  const promoted = await markdownToArticle(
    ["### Uno", "#### Detalle", "### Dos"].join("\n\n")
  );
  assert.match(promoted.html, /<h2 id="uno">/);
  assert.match(promoted.html, /<h3 id="detalle">/);
  assert.match(promoted.html, /<h2 id="dos">/);
  assert.deepEqual(
    promoted.toc.map((entry) => entry.depth),
    [2, 3, 2]
  );

  // A stray h1 in the body is a section under the page title, not a second
  // page title; the h3 that follows it keeps its relative depth.
  const strayTitle = await markdownToArticle(
    ["# Sección", "### Subsección"].join("\n\n")
  );
  assert.doesNotMatch(strayTitle.html, /<h1[\s>]/);
  assert.match(strayTitle.html, /<h2 id="seccion">/);
  assert.match(strayTitle.html, /<h3 id="subseccion">/);
  const { articleAdBreaks } = await import("./blogAds");
  assert.deepEqual(articleAdBreaks(599, []), []);
  assert.deepEqual(articleAdBreaks(600, [300]), [600]);
  assert.deepEqual(articleAdBreaks(1200, [600]), [1200]);
  assert.deepEqual(articleAdBreaks(1201, [430, 610]), [610]);
  assert.deepEqual(articleAdBreaks(2000, [1000, 1500]), [1000]);
  assert.deepEqual(articleAdBreaks(2001, [690, 750, 1490]), [690, 1490]);
  assert.deepEqual(articleAdBreaks(3000, [100, 2980]), [3000]);
  assert.deepEqual(articleAdBreaks(2200, [1080, 1320]), [1080]);
  console.log("markdownToArticle and blog ad placements: ok");
};

// --- blog JSON-LD --------------------------------------------------------
function checkBlogJsonLd() {
  // Syntax that would end the script tag early, plus markup in every string
  // field a page serializes.
  const linked: CosmicPost = {
    id: "j",
    slug: "json-ld",
    title: "Título con </script><script>alert(1)</script>",
    created_at: "2026-04-01T00:00:00Z",
    metadata: {
      teaser: "**Bold** <em>teaser</em> & <script>x</script>",
      categories: [{ slug: "dev", title: "Dev" }],
      hero: { imgix_url: "https://imgix.example/c.jpg" },
    },
  };

  // A post without FAQs stays a single BlogPosting node.
  const posting = generateBlogPostingJsonLd(linked);
  assert.equal(posting["@type"], "BlogPosting");
  assert.ok(
    String(posting["@id"]).endsWith("/blog/posts/json-ld/#BlogPosting")
  );
  assert.equal(posting.headline, linked.title);
  assert.deepEqual(posting.image, {
    "@type": "ImageObject",
    "@id": "https://imgix.example/c.jpg",
    url: "https://imgix.example/c.jpg",
  });
  assert.equal(posting["@graph"], undefined);
  assert.ok(!toJsonLdScript(posting).includes("FAQPage"));

  // FAQs add one FAQPage node after the BlogPosting, with the same strings the
  // page renders, and nothing when the list is empty.
  const faqs = [
    { question: "¿Qué es <b>esto</b>?", answer: "Un <script>x</script> truco" },
  ];
  const withFaqs = generateBlogPostingJsonLd({
    ...linked,
    metadata: { ...linked.metadata, faqs },
  });
  assert.deepEqual(
    withFaqs["@graph"].map((node: { "@type": string }) => node["@type"]),
    ["BlogPosting", "FAQPage"]
  );
  assert.ok(
    String(withFaqs["@graph"][1]["@id"]).endsWith(
      "/blog/posts/json-ld/#FAQPage"
    )
  );
  assert.deepEqual(withFaqs["@graph"][1].mainEntity[0], {
    "@type": "Question",
    name: faqs[0].question,
    acceptedAnswer: { "@type": "Answer", text: faqs[0].answer },
  });
  assert.equal(
    generateBlogPostingJsonLd({
      ...linked,
      metadata: { ...linked.metadata, faqs: [] },
    })["@graph"],
    undefined
  );

  // Serialization: no raw `<` survives, and the JSON still round-trips to the
  // same object, so escaping changes the bytes and not the schema.
  for (const data of [posting, withFaqs, generateBlogJsonLd([linked])]) {
    const script = toJsonLdScript(data);
    assert.ok(!script.includes("<"));
    assert.ok(script.includes("\\u003c"));
    assert.deepEqual(JSON.parse(script), data);
  }

  // The index keeps one BlogPosting per post inside the Blog node.
  const blog = generateBlogJsonLd([linked]);
  assert.equal(blog["@type"], "Blog");
  assert.equal(blog.blogPost.length, 1);
  assert.equal(blog.blogPost[0]["@type"], "BlogPosting");

  // BreadcrumbList mirrors Home -> Blog -> Category -> Post.
  const crumbs = generateBlogBreadcrumbJsonLd(linked);
  assert.equal(crumbs["@type"], "BreadcrumbList");
  assert.equal(crumbs.itemListElement.length, 4);
  assert.equal(crumbs.itemListElement[2].name, "Dev");
  assert.equal(crumbs.itemListElement[3].name, linked.title);

  // Related posts filter by shared category, newest first, excluding self/next.
  const sampleArchive = buildArchive([
    post("a", "2026-01-01T00:00:00Z", "ai"),
    post("b", "2026-02-01T00:00:00Z", "ai"),
    post("c", "2026-03-01T00:00:00Z", "ai"),
    post("d", "2026-04-01T00:00:00Z", "other"),
  ]);
  assert.deepEqual(
    relatedPosts(sampleArchive.rows, "c", 3, "b").map((r) => r.slug),
    ["a"]
  );

  console.log("blogJsonLd: ok");
}

// --- search matches across accents ---------------------------------------
function checkSearch() {
  // A query typed without accents matches the accented word.
  const plain = accentInsensitivePattern("analisis");
  assert.ok(plain);
  assert.ok(new RegExp(plain, "i").test("Análisis de riesgo"));

  // And the accented query still matches the unaccented text.
  const accented = accentInsensitivePattern("Dócker");
  assert.ok(accented);
  assert.ok(new RegExp(accented, "i").test("docker images"));

  // Case is handled by the caller's flag; regex metacharacters stay literal.
  assert.equal(accentInsensitivePattern("a.b"), "[aàáâãäå]\\.b");
  assert.equal(accentInsensitivePattern("   "), null);
  assert.equal(
    accentInsensitivePattern("x".repeat(MAX_SEARCH_QUERY_LENGTH + 1)),
    null
  );

  // A space must survive so multi-word queries keep working.
  assert.equal(accentInsensitivePattern("ab c"), "[aàáâãäå]b [cç]");

  console.log("searchQuery: ok");
}

checkSearch();
checkBlogJsonLd();

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
