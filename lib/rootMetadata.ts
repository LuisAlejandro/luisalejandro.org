import type { Metadata, Viewport } from "next";

import { ADSENSE_PUBLISHER_ID, config, experience } from "@constants/constants";
import { INK, PAPER, pageMeta } from "@lib/metadata";

const siteTitle =
  "Luis Alejandro | Full Stack AI Engineer & Open Source Expert";
const siteDescription = `Venezuelan full-stack AI engineer with more than ${experience} years of remote experience in TypeScript, Python, Go and LLM integration. Open-source projects, agent tooling and a developer blog.`;

export const rootMetadata: Metadata = {
  metadataBase: new URL(config.url),
  keywords: [
    "Venezuelan software engineer",
    "remote full stack developer",
    "TypeScript developer",
    "Python developer",
    "Golang developer",
    "open source contributor",
    "remote work specialist",
    "Next.js developer",
    "Docker expert",
    "AWS developer",
    "software architect",
    "web development",
    "API development",
    "DevOps engineer",
    "Latin American developer",
    "freelance developer",
    "software consultant",
    "GitHub developer",
    "React developer",
    "Node.js developer",
  ],
  authors: [{ name: config.author.name }],
  generator: config.generator,
  applicationName: config.app_name,
  robots: {
    index: true,
    follow: true,
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
  },
  ...pageMeta({ title: siteTitle, description: siteDescription, path: "/" }),
  icons: {
    icon: [
      {
        url: `${config.url}/favicon/favicon.svg`,
        type: "image/svg+xml",
      },
      {
        url: `${config.url}/favicon/favicon.png`,
        type: "image/png",
      },
      {
        url: `${config.url}/favicon/favicon.ico`,
        type: "image/x-icon",
      },
      {
        url: `${config.url}/favicon/favicon-32x32.png`,
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: `${config.url}/favicon/favicon-16x16.png`,
        sizes: "16x16",
        type: "image/png",
      },
    ],
    shortcut: `${config.url}/favicon/favicon.ico`,
    apple: [
      {
        url: `${config.url}/favicon/apple-touch-icon.png`,
        sizes: "180x180",
        type: "image/png",
      },
    ],
    other: [
      {
        rel: "mask-icon",
        url: `${config.url}/favicon/safari-pinned-tab.svg`,
        color: INK,
      },
    ],
  },
  manifest: `${config.url}/favicon/site.webmanifest`,
  alternates: {
    canonical: config.url,
    types: {
      "application/rss+xml": [
        {
          url: `${config.url}/blog/posts/feed.xml`,
          title: "RSS feed",
        },
      ],
      "application/atom+xml": [
        {
          url: `${config.url}/blog/posts/atom.xml`,
          title: "Atom feed",
        },
      ],
      "application/feed+json": [
        {
          url: `${config.url}/blog/posts/feed.json`,
          title: "JSON feed",
        },
      ],
      "application/xml": [
        {
          url: `${config.url}/sitemap.xml`,
          title: "Sitemap",
        },
      ],
    },
  },
  other: {
    // Google AdSense verification
    "google-adsense-account": ADSENSE_PUBLISHER_ID || "",

    // Sitemap reference
    sitemap: `${config.url}/sitemap.xml`,

    // Microsoft Application metadata
    "msapplication-starturl": config.url,
    "msapplication-tooltip": config.app_name,
    "msapplication-window": "width=1024;height=768",
    "msapplication-task": `name=${config.app_name};action-uri=${config.url};icon-uri=${config.url}/favicon/favicon.ico`,
    "msapplication-TileImage": `${config.url}/favicon/mstile-144x144.png`,
    "msapplication-TileColor": PAPER,
    "msapplication-config": `${config.url}/favicon/browserconfig.xml`,
  },
};

export const rootViewport: Viewport = {
  width: "device-width",
  initialScale: 1.0,
  userScalable: true,
  themeColor: PAPER,
  colorScheme: "light",
};
