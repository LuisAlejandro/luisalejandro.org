import type { Metadata } from "next";

import { config } from "@constants/constants";
import { truncateAtWord } from "@lib/plainText";

export type PreviewImage = {
  url: string;
  alt: string;
  width?: number;
  height?: number;
};

/** One name for the site in every preview, so a share never shows two. */
export const SITE_NAME = "Luis Alejandro Martínez Faneyth";

/** Audits flag a meta description shorter than this. */
export const MIN_DESCRIPTION_LENGTH = 70;

/**
 * Snippet length once a short description has to be extended. Copy that is
 * already long enough is not capped here; shortening it is a separate fix.
 */
export const MAX_DESCRIPTION_LENGTH = 160;

/** Search engines crop titles past this length, so the shared template caps them. */
export const MAX_TITLE_LENGTH = 60;

/** Bound a page title on a word boundary; short titles pass through unchanged. */
export function pageTitle(title: string): string {
  return truncateAtWord(title, MAX_TITLE_LENGTH);
}

/**
 * Opening of the blog's own description in `app/blog/layout.tsx`. Used only
 * when a page's summary is under the minimum and it has no longer copy.
 */
const DESCRIPTION_FLOOR =
  "Blog de desarrollo de software por ingeniero venezolano. Tutoriales de TypeScript, Python, Golang.";

function joinDescription(primary: string, extra: string): string {
  if (!extra) return primary;
  if (!primary) return extra;
  if (extra.startsWith(primary)) return extra;
  if (primary.startsWith(extra)) return primary;
  const glue = /[.!?\u2026]$/.test(primary) ? " " : ". ";
  return `${primary}${glue}${extra}`;
}

/** Keep an extended description inside the snippet. The source was over the max. */
function clampExtended(text: string): string {
  if (text.length <= MAX_DESCRIPTION_LENGTH) return text;
  const trimmed = truncateAtWord(text, MAX_DESCRIPTION_LENGTH);
  if (
    trimmed.length >= MIN_DESCRIPTION_LENGTH &&
    trimmed.length <= MAX_DESCRIPTION_LENGTH
  ) {
    return trimmed;
  }
  const cut = Array.from(text)
    .slice(0, MAX_DESCRIPTION_LENGTH - 1)
    .join("")
    .trimEnd();
  return `${cut}\u2026`;
}

/**
 * Description for the shared preview tags.
 *
 * Text that already meets the minimum is returned unchanged, including copy
 * over the maximum. Shorter text is extended from `fallback` (page copy the
 * summary left out) and then from the blog's own description.
 */
export function pageDescription(text: string, fallback = ""): string {
  const primary = text.trim();
  if (primary.length >= MIN_DESCRIPTION_LENGTH) return primary;

  let combined = joinDescription(primary, fallback.replace(/\s+/g, " ").trim());
  if (combined.length < MIN_DESCRIPTION_LENGTH) {
    combined = joinDescription(combined, DESCRIPTION_FLOOR);
  }
  if (combined.length < MIN_DESCRIPTION_LENGTH) {
    combined = DESCRIPTION_FLOOR;
  }
  return clampExtended(combined);
}
/** Paper and ink: the only two colours browser chrome and tiles may use. */
export const PAPER = "#f4f4f0";
export const INK = "#0e0e0d";

/**
 * The card every link preview falls back to: the vortex drawing at
 * public/images/social-card.png. 1200x630 is the size Open Graph, Twitter,
 * Slack and iMessage crop least, and all of them ignore an SVG.
 */
export const SOCIAL_CARD: PreviewImage = {
  url: `${config.url}/images/social-card.png`,
  width: 1200,
  height: 630,
  alt: "Luis Alejandro — full-stack AI engineer",
};

/**
 * One image for both preview formats, so a page cannot advertise one picture
 * to Open Graph and another to Twitter. Pass the page's own illustration where
 * it has one; otherwise the card answers.
 */
export function preview(image: PreviewImage = SOCIAL_CARD) {
  return {
    openGraph: [image],
    twitter: [{ url: image.url, alt: image.alt }],
  };
}

type PageMetaInput = {
  title: string;
  description: string;
  /** Site-relative path, e.g. "/about". */
  path: string;
  image?: PreviewImage;
  type?: "website" | "article";
  locale?: "en_US" | "es_VE";
};

/**
 * The preview tags a page owns. Next.js replaces a parent's `openGraph` and
 * `twitter` objects instead of merging them, so a page that sets either one
 * must restate the site-wide fields too; this is where they are restated.
 */
export function pageMeta({
  title,
  description,
  path,
  image = SOCIAL_CARD,
  type = "website",
  locale = "en_US",
}: PageMetaInput): Pick<
  Metadata,
  "title" | "description" | "openGraph" | "twitter"
> {
  const url = `${config.url}${path === "/" ? "" : path}`;
  const card = preview(image);
  const summary = pageDescription(description);
  const boundedTitle = pageTitle(title);
  return {
    title: boundedTitle,
    description: summary,
    openGraph: {
      title: boundedTitle,
      description: summary,
      url,
      siteName: SITE_NAME,
      locale,
      type,
      images: card.openGraph,
    },
    twitter: {
      card: "summary_large_image",
      title: boundedTitle,
      description: summary,
      images: card.twitter,
      site: `@${config.blog.twitter}`,
      creator: `@${config.author.twitter}`,
    },
  };
}
