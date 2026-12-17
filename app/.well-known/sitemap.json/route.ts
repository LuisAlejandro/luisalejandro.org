import { NextResponse } from "next/server";

import {
  canonicalHostnameUrl,
  SITE_PROFILE_DATE_MODIFIED,
} from "@constants/constants";
import { getAllPostsForHome, getPopulatedCategories } from "@lib/api";
import { logError } from "@lib/logger";

const CASE_STUDIES = [
  "expedia",
  "soleit",
  "dockershelf",
  "canaima",
  "wheeltheworld",
  "mash",
  "wholmaster",
  "shoky",
  "blog-system",
  "botanas",
  "tetra",
];

function absoluteUrl(path: string): string {
  return `${canonicalHostnameUrl}${path}`;
}

function isoDate(...candidates: unknown[]): string | undefined {
  for (const candidate of candidates) {
    if (typeof candidate === "string" && candidate) {
      const parsed = new Date(candidate);
      if (!Number.isNaN(parsed.getTime())) {
        return parsed.toISOString();
      }
    }
  }
  return undefined;
}

type SitemapEntry = {
  url: string;
  markdown?: string;
  lastmod?: string;
  changefreq?: string;
  priority?: number;
};

export async function GET() {
  try {
    const posts = await getAllPostsForHome();
    const categories = await getPopulatedCategories();
    const profileLastmod = isoDate(SITE_PROFILE_DATE_MODIFIED);
    const blogLastmod = isoDate(posts[0]?.modified_at, posts[0]?.created_at);

    const urls: SitemapEntry[] = [
      {
        url: canonicalHostnameUrl,
        markdown: absoluteUrl("/index.md"),
        lastmod: profileLastmod,
        changefreq: "weekly",
        priority: 1.0,
      },
      {
        url: absoluteUrl("/portfolio"),
        markdown: absoluteUrl("/portfolio.md"),
        lastmod: profileLastmod,
        changefreq: "monthly",
        priority: 0.8,
      },
      {
        url: absoluteUrl("/about"),
        markdown: absoluteUrl("/about.md"),
        lastmod: profileLastmod,
        changefreq: "monthly",
        priority: 0.7,
      },
      {
        url: absoluteUrl("/contact"),
        markdown: absoluteUrl("/contact.md"),
        changefreq: "yearly",
        priority: 0.5,
      },
      {
        url: absoluteUrl("/privacy"),
        markdown: absoluteUrl("/privacy.md"),
        changefreq: "yearly",
        priority: 0.2,
      },
      ...CASE_STUDIES.map((slug) => ({
        url: absoluteUrl(`/case-studies/${slug}`),
        markdown: absoluteUrl(`/case-studies/${slug}.md`),
        changefreq: "monthly",
        priority: 0.3,
      })),
      {
        url: absoluteUrl("/blog"),
        markdown: absoluteUrl("/blog.md"),
        ...(blogLastmod ? { lastmod: blogLastmod } : {}),
        changefreq: "weekly",
        priority: 0.8,
      },
      ...categories.map((category: any) => ({
        url: absoluteUrl(`/blog/category/${category.slug}`),
        markdown: absoluteUrl(`/blog/category/${category.slug}.md`),
        changefreq: "monthly",
        priority: 0.5,
      })),
      ...posts.map((post: any) => {
        const lastmod = isoDate(post.modified_at, post.created_at);
        return {
          url: absoluteUrl(`/blog/posts/${post.slug}`),
          markdown: absoluteUrl(`/blog/posts/${post.slug}.md`),
          ...(lastmod ? { lastmod } : {}),
          changefreq: "monthly",
          priority: 0.7,
        };
      }),
    ];

    return NextResponse.json(
      {
        version: "1.0",
        site: canonicalHostnameUrl,
        generatedAt: new Date().toISOString(),
        urls,
      },
      {
        headers: {
          "Cache-Control": "s-maxage=3600, stale-while-revalidate",
          "Cache-Tag": "blog-listings",
          "Netlify-Cache-Tag": "blog-listings",
        },
      }
    );
  } catch (error) {
    logError("sitemap-json", error);
    return NextResponse.json(
      { error: "Error generating sitemap.json" },
      { status: 500 }
    );
  }
}
