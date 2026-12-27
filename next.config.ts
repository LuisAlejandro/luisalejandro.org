import { withSentryConfig } from "@sentry/nextjs/config";
import type { NextConfig } from "next";

import { legacyBlogRedirects } from "./lib/blogRedirects";
import { contentSecurityPolicy } from "./lib/contentSecurityPolicy";
import { discoveryLinks } from "./lib/markdown/twinHeaders";

const config: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "imgix.cosmicjs.com",
      },
      {
        protocol: "https",
        hostname: "cdn.cosmicjs.com",
      },
    ],
    formats: ["image/webp", "image/avif"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Only the qualities the code actually requests — extra entries would add
    // whole new cache-key families per image without any visual gain.
    qualities: [75, 85],
  },
  async headers() {
    const csp = (blog: boolean) => ({
      key: "Content-Security-Policy",
      value: contentSecurityPolicy(blog),
    });
    return [
      // Keep the policies disjoint: two CSP headers would restrict blog ads.
      ...(process.env.NODE_ENV === "production"
        ? [
            { source: "/:path((?!blog(?:/|$)).*)", headers: [csp(false)] },
            { source: "/blog/:path*", headers: [csp(true)] },
          ]
        : []),
      // Feeds — 1h CDN cache + purge tags (blog-listings in BLOG_PURGE_TAGS)
      {
        source: "/blog/posts/:feed((?:feed|atom)\\.xml|feed\\.json)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, stale-while-revalidate=86400",
          },
          {
            key: "CDN-Cache-Control",
            value: "public, max-age=3600, stale-while-revalidate=86400",
          },
          {
            key: "Netlify-CDN-Cache-Control",
            value: "public, max-age=3600, stale-while-revalidate=86400",
          },
          {
            key: "Cache-Tag",
            value: "blog-listings, content",
          },
          {
            key: "Netlify-Cache-Tag",
            value: "blog-listings, content",
          },
          {
            key: "Vary",
            value: "Accept-Encoding",
          },
        ],
      },
      // Forever cache for blog posts - content is immutable once published
      {
        source:
          "/blog/posts/:slug((?!feed\\.xml$)(?!atom\\.xml$)(?!feed\\.json$).+)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
          {
            key: "CDN-Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
          {
            key: "Netlify-CDN-Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
          {
            key: "Cache-Tag",
            value: "blog-posts, content",
          },
          {
            key: "Netlify-Cache-Tag",
            value: "blog-posts, content",
          },
          {
            key: "Vary",
            value: "Accept-Encoding",
          },
        ],
      },
      // Forever cache for case studies - content is immutable
      {
        source: "/case-studies/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
          {
            key: "CDN-Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
          {
            key: "Netlify-CDN-Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
          {
            key: "Cache-Tag",
            value: "case-studies, content",
          },
          {
            key: "Netlify-Cache-Tag",
            value: "case-studies, content",
          },
          {
            key: "Vary",
            value: "Accept-Encoding",
          },
        ],
      },
      // Revalidation cache for blog index
      {
        source: "/blog",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, stale-while-revalidate=86400",
          },
          {
            key: "CDN-Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
          {
            key: "Netlify-CDN-Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
          {
            key: "Cache-Tag",
            value: "blog-index, blog-listings, content",
          },
          {
            key: "Netlify-Cache-Tag",
            value: "blog-index, blog-listings, content",
          },
          {
            key: "Vary",
            value: "Accept-Encoding",
          },
        ],
      },
      // Revalidation cache for blog category pages
      {
        source: "/blog/category/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, stale-while-revalidate=86400",
          },
          {
            key: "CDN-Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
          {
            key: "Netlify-CDN-Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
          {
            key: "Cache-Tag",
            value: "blog-index, blog-listings, content",
          },
          {
            key: "Netlify-Cache-Tag",
            value: "blog-index, blog-listings, content",
          },
          {
            key: "Vary",
            value: "Accept-Encoding",
          },
        ],
      },
      // Revalidation cache for portfolio
      {
        source: "/portfolio",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, stale-while-revalidate=86400",
          },
          {
            key: "CDN-Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
          {
            key: "Netlify-CDN-Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
          {
            key: "Cache-Tag",
            value: "portfolio, content",
          },
          {
            key: "Netlify-Cache-Tag",
            value: "portfolio, content",
          },
          {
            key: "Vary",
            value: "Accept-Encoding",
          },
        ],
      },
      // Homepage — was Netlify max-age=0; required for Cloudflare edge eligibility
      {
        source: "/",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, stale-while-revalidate=86400",
          },
          {
            key: "CDN-Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
          {
            key: "Netlify-CDN-Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
          {
            key: "Cache-Tag",
            value: "homepage, content",
          },
          {
            key: "Netlify-Cache-Tag",
            value: "homepage, content",
          },
          {
            key: "Vary",
            value: "Accept-Encoding",
          },
        ],
      },
      // Contact page
      {
        source: "/contact",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, stale-while-revalidate=86400",
          },
          {
            key: "CDN-Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
          {
            key: "Netlify-CDN-Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
          {
            key: "Cache-Tag",
            value: "contact, content",
          },
          {
            key: "Netlify-Cache-Tag",
            value: "contact, content",
          },
          {
            key: "Vary",
            value: "Accept-Encoding",
          },
        ],
      },
      // Apps marketing pages (static copy; forms/APIs stay under /api)
      {
        source: "/apps/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, stale-while-revalidate=86400",
          },
          {
            key: "CDN-Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
          {
            key: "Netlify-CDN-Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
          {
            key: "Cache-Tag",
            value: "apps, content",
          },
          {
            key: "Netlify-Cache-Tag",
            value: "apps, content",
          },
          {
            key: "Vary",
            value: "Accept-Encoding",
          },
        ],
      },
      {
        // Next.js skips a route's Link header if one is already set. Markdown
        // responses supply both discovery links and their own canonical.
        source: "/:path((?!markdown-twin(?:/|$)|.*[.]md$).*)",
        headers: [
          {
            key: "Link",
            value: discoveryLinks,
          },
        ],
      },
    ];
  },
  // Projects no longer have pages of their own: each is a row on the
  // portfolio that opens in place. Old links land on that row.
  async redirects() {
    return [
      ...legacyBlogRedirects,
      {
        source: "/feed.xml",
        destination: "/blog/posts/feed.xml",
        permanent: true,
      },
      {
        source: "/atom.xml",
        destination: "/blog/posts/atom.xml",
        permanent: true,
      },
      {
        source: "/feed.json",
        destination: "/blog/posts/feed.json",
        permanent: true,
      },
      {
        source: "/portfolio/:slug.md",
        destination: "/portfolio.md",
        permanent: true,
      },
      {
        source: "/portfolio/:slug",
        destination: "/portfolio#:slug",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      afterFiles: [
        {
          source: "/index.md",
          destination: "/markdown-twin",
        },
        {
          source: "/:path((?!(?:_next|api|\\.well-known)).*)\\.md",
          destination: "/markdown-twin/:path",
        },
      ],
    };
  },
  experimental: {
    optimizePackageImports: ["yet-another-react-lightbox"],
  },
  turbopack: {
    root: __dirname,
    rules: {
      "*.svg": {
        loaders: [
          {
            loader: "@svgr/webpack",
            options: {
              svgoConfig: {
                plugins: [
                  {
                    name: "preset-default",
                    params: {
                      overrides: {
                        removeNonInheritableGroupAttrs: false,
                        moveElemsAttrsToGroup: false,
                        moveGroupAttrsToElems: false,
                        collapseGroups: false,
                        cleanupIds: false,
                      },
                    },
                  },
                ],
              },
            },
          },
        ],
        as: "*.js",
      },
    },
  },
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: [
        {
          loader: "@svgr/webpack",
          options: {
            svgoConfig: {
              plugins: [
                {
                  name: "preset-default",
                  params: {
                    overrides: {
                      removeNonInheritableGroupAttrs: false,
                      moveElemsAttrsToGroup: false,
                      moveGroupAttrsToElems: false,
                      collapseGroups: false,
                      cleanupIds: false,
                    },
                  },
                },
              ],
            },
          },
        },
      ],
    });

    return config;
  },
};

export default withSentryConfig(config, {
  // For all available options, see:
  // https://github.com/getsentry/sentry-webpack-plugin#options

  org: "luis-alejandro",
  project: "luisalejandroorg",
  authToken: process.env.SENTRY_AUTH_TOKEN,

  // Disable Sentrytelemetry
  telemetry: false,

  silent: true,

  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

  // Default upload scope keeps Netlify builds fast; re-enable if client traces regress.
  widenClientFileUpload: false,

  // Route browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers.
  // This can increase your server load as well as your hosting bill.
  // Note: Check that the configured route will not match with your Next.js proxy, otherwise reporting of client-
  // side errors will fail.
  tunnelRoute: "/monitoring",

  // Source maps configuration
  sourcemaps: {
    // Hides source maps from generated client bundles
    assets: "./.next/**/*",
    ignore: [
      "node_modules",
      "**/*.woff2",
      "**/*.css",
      "**/*.{md,MD}",
      "**/Dockerfile*",
      "**/.dockerignore",
      "**/.editorconfig",
      "**/.tsbuildinfo",
      "**/Makefile",
    ],
    deleteSourcemapsAfterUpload: true,
  },

  // Sentry v11 moved this from the removed top-level `disableLogger` option.
  webpack: {
    treeshake: {
      removeDebugLogging: true,
    },
  },
});
