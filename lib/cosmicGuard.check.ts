/**
 * Self-check for the empty-Cosmic-credential guard (no test runner in this repo).
 *   npx tsx lib/cosmicGuard.check.ts
 *
 * The parent runs two child processes because lib/api.ts reads the Cosmic env at
 * import time. The child replaces global fetch with a counter, so "guard returns
 * empty" means zero client calls and "keys are set" means at least one call —
 * without touching the network.
 */
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const self = fileURLToPath(import.meta.url);
const mode = process.argv[2];

async function run(modeName: "empty" | "set") {
  let calls = 0;
  globalThis.fetch = (async () => {
    calls += 1;
    return new Response(JSON.stringify({ objects: [] }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  }) as typeof fetch;

  const api = await import("./api");

  // The outage assertion may only fire when Cosmic is configured; a keyless
  // build (never deployed) must fall through to notFound/empty handling.
  if (modeName === "empty") {
    assert.equal(
      api.cosmicConfigured(),
      false,
      "empty env reported Cosmic as configured"
    );
    assert.equal(
      api.shouldAssertArchive(0),
      false,
      "empty env still asserted the archive"
    );
  } else {
    assert.equal(
      api.cosmicConfigured(),
      true,
      "set env reported Cosmic as unconfigured"
    );
    assert.equal(
      api.shouldAssertArchive(0),
      true,
      "set env did not assert an empty archive"
    );
    assert.equal(
      api.shouldAssertArchive(5),
      false,
      "set env asserted a non-empty archive"
    );
  }
  assert.equal(
    api.shouldAssertArchive(0, true),
    true,
    "explicit configured=true did not assert"
  );
  assert.equal(
    api.shouldAssertArchive(0, false),
    false,
    "explicit configured=false asserted"
  );

  const emptyCases: [string, () => Promise<unknown>, unknown][] = [
    ["getAllPostsSlugs", () => api.getAllPostsSlugs(), []],
    ["getAllPostsForHome", () => api.getAllPostsForHome(), []],
    ["getLatestPosts", () => api.getLatestPosts(), []],
    ["getPostById", () => api.getPostById("id"), undefined],
    ["getPostsByIds", () => api.getPostsByIds(["id"]), []],
    ["getPost", () => api.getPost("slug"), undefined],
    ["getCategoryDetails", () => api.getCategoryDetails("slug"), undefined],
    ["searchPosts", () => api.searchPosts("query"), []],
    ["getAllCategories", () => api.getAllCategories(), []],
    ["getPopulatedCategories", () => api.getPopulatedCategories(), []],
    [
      "getPublishedPostForTwin",
      () => api.getPublishedPostForTwin("slug"),
      undefined,
    ],
    [
      "getPublishedPostsForHomeTwin",
      () => api.getPublishedPostsForHomeTwin(),
      [],
    ],
    [
      "getPublishedPostsForCategoryTwin",
      () => api.getPublishedPostsForCategoryTwin("slug"),
      { categoryPosts: [], categoryName: undefined },
    ],
  ];

  for (const [name, call, expected] of emptyCases) {
    const before = calls;
    const result = await call();
    assert.deepEqual(
      result,
      expected,
      `${name} returned the wrong empty shape`
    );
    if (modeName === "empty") {
      assert.equal(
        calls,
        before,
        `${name} called the Cosmic client without credentials`
      );
    } else {
      assert.ok(
        calls > before,
        `${name} did not call the Cosmic client with credentials set`
      );
    }
  }
}

if (mode === "empty" || mode === "set") {
  run(mode).catch((error) => {
    console.error(error);
    process.exit(1);
  });
} else {
  for (const childMode of ["empty", "set"] as const) {
    const env = { ...process.env };
    if (childMode === "empty") {
      env.COSMIC_BUCKET_SLUG = "";
      env.COSMIC_READ_KEY = "";
    } else {
      env.COSMIC_BUCKET_SLUG = "check-bucket";
      env.COSMIC_READ_KEY = "check-read-key";
    }
    const child = spawnSync(
      process.execPath,
      ["--import", "tsx", self, childMode],
      {
        env,
        encoding: "utf8",
      }
    );
    assert.equal(
      child.status,
      0,
      `${childMode} child failed:\n${child.stderr || child.stdout}`
    );
  }
  console.log(
    "cosmicGuard.check: empty env guards return empty shapes with 0 client calls; set env still calls the client"
  );
}
