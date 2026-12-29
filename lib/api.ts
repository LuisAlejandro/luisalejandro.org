import { createBucketClient } from "@cosmicjs/sdk";
import { unstable_cache } from "next/cache";

import { topicTitle } from "@lib/blogTopics";
import { ENV_NAME } from "@constants/constants";
import { logError } from "@lib/logger";
import { accentInsensitivePattern } from "@lib/searchQuery";
import { buildArchive, type CosmicPost } from "@lib/blogArchive";

const BUCKET_SLUG = process.env.COSMIC_BUCKET_SLUG;

const READ_KEY = process.env.COSMIC_READ_KEY;

const cosmic = createBucketClient({
  bucketSlug: BUCKET_SLUG || "",
  readKey: READ_KEY || "",
});

const is404 = (error: any) =>
  /not found/i.test(error.message) || error.status === 404;

const hasCosmicCredentials = () => Boolean(BUCKET_SLUG && READ_KEY);

/**
 * Whether this build was given Cosmic credentials at all. A keyless build is a
 * CI smoke build (e.g. Dependabot): it proves the app compiles and must never be
 * deployed.
 */
export const cosmicConfigured = () => hasCosmicCredentials();

/**
 * An empty archive must fail the build only when Cosmic is configured, where it
 * means an outage rather than "no content". A keyless build has no data by
 * definition and falls through to the pages' own empty-state/notFound handling.
 */
export const shouldAssertArchive = (
  rows: number,
  configured: boolean = cosmicConfigured()
) => configured && rows === 0;

export async function getAllPostsSlugs() {
  if (!hasCosmicCredentials()) {
    return [];
  }
  try {
    const data = await cosmic.objects
      .find({
        type: "posts",
      })
      .props("slug");
    return data?.objects.length ? data?.objects : [];
  } catch (error) {
    logError("getAllPostsSlugs", error, {
      bucketSlug: BUCKET_SLUG || "",
      hasReadKey: !!READ_KEY,
    });
    return [];
  }
}

export async function getAllPostsForHome(
  limit?: number,
  options?: { signalUpstreamFailure?: boolean }
) {
  if (!hasCosmicCredentials()) {
    return [];
  }
  try {
    const query = cosmic.objects
      .find({
        type: "posts",
        status:
          ENV_NAME !== "local" ? "published" : { $in: ["published", "draft"] },
      })
      .props([
        "id",
        "slug",
        "title",
        "metadata.hero",
        "metadata.categories",
        "metadata.teaser",
        "created_at",
        "modified_at",
      ])
      .sort("-created_at");

    // A zero/negative limit must not fall through to the whole collection.
    const take = typeof limit === "number" ? limit : 0;
    const data = take > 0 ? await query.limit(take) : await query;
    return data?.objects;
  } catch (error) {
    logError("getAllPostsForHome", error, {
      bucketSlug: BUCKET_SLUG || "",
      hasReadKey: !!READ_KEY,
      envName: ENV_NAME,
    });
    if (options?.signalUpstreamFailure) {
      throw error;
    }
    return [];
  }
}

export async function getLatestPosts(limit = 10) {
  if (!hasCosmicCredentials()) {
    return [];
  }
  try {
    const data = await cosmic.objects
      .find({
        type: "posts",
        status:
          ENV_NAME !== "local" ? "published" : { $in: ["published", "draft"] },
      })
      .props(["id", "title", "slug", "created_at"])
      .sort("-created_at")
      .limit(limit);
    return data?.objects;
  } catch (error) {
    logError("getLatestPosts", error, {
      bucketSlug: BUCKET_SLUG || "",
      hasReadKey: !!READ_KEY,
      envName: ENV_NAME,
    });
    return [];
  }
}

export async function getPostById(id: string) {
  if (!hasCosmicCredentials()) {
    return undefined;
  }
  try {
    const data = await cosmic.objects
      .find({
        type: "posts",
        id,
      })
      .props(["id", "title", "slug", "created_at"]);
    return data?.objects.length ? data?.objects[0] : undefined;
  } catch (error) {
    logError("getPostById", error, {
      postId: id,
      bucketSlug: BUCKET_SLUG || "",
      hasReadKey: !!READ_KEY,
    });
    return undefined;
  }
}

export async function getPostsByIds(ids: string[]) {
  if (!hasCosmicCredentials()) {
    return [];
  }
  try {
    const data = await cosmic.objects
      .find({
        type: "posts",
        id: {
          $in: ids,
        },
      })
      .props(["id", "title", "slug", "created_at"])
      .sort("-created_at");
    return data?.objects.length ? data?.objects : [];
  } catch (error) {
    logError("getPostsByIds", error, {
      postIds: ids,
      idsCount: ids.length,
      bucketSlug: BUCKET_SLUG || "",
      hasReadKey: !!READ_KEY,
    });
    return [];
  }
}

/** Post fetch for markdown twins: drafts only in local, matching the listings. */
export async function getPublishedPostForTwin(slug: string) {
  if (!hasCosmicCredentials()) {
    return undefined;
  }
  try {
    const object = await cosmic.objects
      .find({
        type: "posts",
        slug,
        status:
          ENV_NAME !== "local" ? "published" : { $in: ["published", "draft"] },
      })
      .props([
        "title",
        "slug",
        "metadata.content",
        "metadata.categories",
        "created_at",
      ]);
    return object?.objects?.length ? object.objects[0] : undefined;
  } catch (error) {
    if (is404(error)) {
      return undefined;
    }
    logError("getPublishedPostForTwin", error, { slug });
    return undefined;
  }
}

/** Published-only home listing for markdown twins (ignores local draft ENV). */
export async function getPublishedPostsForHomeTwin() {
  if (!hasCosmicCredentials()) {
    return [];
  }
  try {
    const data = await cosmic.objects
      .find({
        type: "posts",
        status: "published",
      })
      .props([
        "id",
        "slug",
        "title",
        "metadata.hero",
        "metadata.categories",
        "metadata.teaser",
        "created_at",
        "modified_at",
      ])
      .sort("-created_at");
    return data?.objects || [];
  } catch (error) {
    logError("getPublishedPostsForHomeTwin", error, {
      bucketSlug: BUCKET_SLUG || "",
      hasReadKey: !!READ_KEY,
    });
    return [];
  }
}

/** Published-only category listing for markdown twins (ignores local draft ENV). */
export async function getPublishedPostsForCategoryTwin(categorySlug: string) {
  if (!hasCosmicCredentials()) {
    return {
      categoryPosts: [],
      categoryName: undefined,
    };
  }
  try {
    const categoryDetails = await getCategoryDetails(categorySlug);

    if (!categoryDetails) {
      return {
        categoryPosts: [],
        categoryName: undefined,
      };
    }

    const data = await cosmic.objects
      .find({
        type: "posts",
        status: "published",
        "metadata.categories": {
          $in: [categoryDetails.id],
        },
      })
      .props([
        "id",
        "title",
        "slug",
        "metadata.hero",
        "metadata.content",
        "metadata.teaser",
        "metadata.categories",
        "created_at",
      ]);

    return {
      categoryPosts: data?.objects.length ? data?.objects : [],
      categoryName: categoryDetails.title || undefined,
    };
  } catch (error) {
    if (is404(error)) {
      return {
        categoryPosts: [],
        categoryName: undefined,
      };
    }
    logError("getPublishedPostsForCategoryTwin", error, {
      categorySlug,
      bucketSlug: BUCKET_SLUG || "",
      hasReadKey: !!READ_KEY,
    });
    return {
      categoryPosts: [],
      categoryName: undefined,
    };
  }
}

/**
 * One published post. The article page, its metadata and its social card read
 * only this record; the next post comes from the archive, not a second query.
 */
export async function getPost(slug: string) {
  if (!hasCosmicCredentials()) {
    return undefined;
  }
  try {
    const object = await cosmic.objects
      .find({
        slug,
        status:
          ENV_NAME !== "local" ? "published" : { $in: ["published", "draft"] },
      })
      .props([
        "id",
        "title",
        "slug",
        "metadata.hero",
        "metadata.content",
        "metadata.teaser",
        "metadata.categories",
        "metadata.faqs",
        "created_at",
        "modified_at",
      ]);
    const post = object?.objects?.[0];
    // Keep article metadata and JSON-LD consistent with archive breadcrumbs.
    for (const category of post?.metadata?.categories ?? []) {
      if (category?.slug)
        category.title = topicTitle(category.slug, category.title);
    }
    return post;
  } catch (error) {
    // Don't throw if a slug doesn't exist
    if (is404(error)) return undefined;
    logError("getPost", error, {
      slug,
      bucketSlug: BUCKET_SLUG || "",
      hasReadKey: !!READ_KEY,
      envName: ENV_NAME,
    });
    throw error;
  }
}

export async function getAllCategories() {
  if (!hasCosmicCredentials()) {
    return [];
  }

  try {
    const data = await cosmic.objects
      .find({
        type: "categories",
      })
      .props(["id", "title", "slug", "content"]);
    return data?.objects.length ? data?.objects : [];
  } catch (error) {
    // Don't throw if an slug doesn't exist
    if (is404(error)) return [];
    logError("getAllCategories", error, {
      bucketSlug: BUCKET_SLUG || "",
      hasReadKey: !!READ_KEY,
    });
    return [];
  }
}

export async function getCategoryDetails(categorySlug: any) {
  if (!hasCosmicCredentials()) {
    return undefined;
  }
  try {
    const object = await cosmic.objects
      .find({
        type: "categories",
        slug: categorySlug,
      })
      .props(["id", "title", "slug"]);
    return object?.objects.length ? object?.objects[0] : undefined;
  } catch (error) {
    // Don't throw if an slug doesn't exist
    if (is404(error)) return undefined;
    logError("getCategoryDetails", error, {
      categorySlug,
      bucketSlug: BUCKET_SLUG || "",
      hasReadKey: !!READ_KEY,
    });
    throw error;
  }
}

export async function searchPosts(
  query: string,
  options?: { signalUpstreamFailure?: boolean }
) {
  if (!hasCosmicCredentials()) {
    return [];
  }
  try {
    // Accent-insensitive, so "analisis" finds "análisis" and vice versa.
    const searchQuery = accentInsensitivePattern(query);

    if (!searchQuery) {
      return [];
    }

    const regexPattern = { $regex: searchQuery, $options: "i" };
    const statusFilter =
      ENV_NAME !== "local" ? "published" : { $in: ["published", "draft"] };
    const postProps = [
      "id",
      "slug",
      "title",
      "metadata.hero",
      "metadata.categories",
      "metadata.teaser",
      "created_at",
    ];

    const data = await cosmic.objects
      .find({
        type: "posts",
        status: statusFilter,
        $or: [{ title: regexPattern }, { "metadata.teaser": regexPattern }],
      })
      .props(postProps)
      .sort("-created_at");

    const posts = data?.objects || [];
    const existingPostIds = new Set(posts.map((p: any) => p.id));

    let matchingCategoryIds: string[] = [];
    try {
      const categoryData = await cosmic.objects
        .find({
          type: "categories",
          title: regexPattern,
        })
        .props(["id"]);

      matchingCategoryIds = (categoryData?.objects || []).map(
        (category: any) => category.id
      );
    } catch (error) {
      if (!is404(error)) {
        throw error;
      }
    }

    if (matchingCategoryIds.length === 0) {
      return posts;
    }

    const categoryPostsData = await cosmic.objects
      .find({
        type: "posts",
        status: statusFilter,
        "metadata.categories": { $in: matchingCategoryIds },
      })
      .props(postProps)
      .sort("-created_at");

    const categoryMatches = (categoryPostsData?.objects || []).filter(
      (post: any) => !existingPostIds.has(post.id)
    );

    return [...posts, ...categoryMatches];
  } catch (error) {
    logError("searchPosts", error, {
      query,
      bucketSlug: BUCKET_SLUG || "",
      hasReadKey: !!READ_KEY,
      envName: ENV_NAME,
    });
    if (options?.signalUpstreamFailure) {
      throw error;
    }
    return [];
  }
}

/**
 * Categories that at least one post actually references.
 *
 * Cosmic keeps category records that no longer have posts — and at least two of
 * them no longer resolve by slug, so `/blog/category/<slug>` returns 404 for
 * them. Listing or linking those advertises dead URLs, so both the sitemap and
 * the category index use this instead of getAllCategories().
 */
export async function getPopulatedCategories() {
  try {
    const [categories, posts] = await Promise.all([
      getAllCategories(),
      getAllPostsForHome(),
    ]);

    const used = new Set<string>();
    for (const post of posts ?? []) {
      for (const category of post?.metadata?.categories ?? []) {
        if (category?.slug) used.add(category.slug);
      }
    }

    return (categories ?? []).filter(
      (category: any) => category?.slug && used.has(category.slug)
    );
  } catch (error) {
    logError("getPopulatedCategories", error, {});
    return [];
  }
}

/** Post bodies are only needed where word totals and reading times render. */
async function getAllPostsWithBody() {
  if (!hasCosmicCredentials()) {
    return [];
  }
  const query = cosmic.objects
    .find({
      type: "posts",
      status:
        ENV_NAME !== "local" ? "published" : { $in: ["published", "draft"] },
    })
    .props([
      "id",
      "slug",
      "title",
      "metadata.hero",
      "metadata.categories",
      "metadata.teaser",
      "metadata.content",
      "created_at",
      "modified_at",
    ])
    .sort("-created_at");

  const data = await query;
  return (data?.objects ?? []) as CosmicPost[];
}

/**
 * The blog's derived archive, topics and specs. Cached so the 34 prerendered
 * post pages and every category page share one collection fetch instead of one
 * each; `blog-listings` is purged by the revalidate route.
 */
export const getBlogArchive = unstable_cache(
  async () => {
    const [posts, categories] = await Promise.all([
      getAllPostsWithBody(),
      getAllCategories(),
    ]);
    return { posts, archive: buildArchive(posts, categories) };
  },
  ["blog-archive"],
  { tags: ["blog-listings"] }
);
