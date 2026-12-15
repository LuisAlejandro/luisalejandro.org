/**
 * Strip HTML tags for plain-text excerpts (metadata, JSON-LD).
 * Uses repeated replacement so nested/bypass patterns cannot survive.
 */
export function stripHtmlToPlainText(html: string): string {
  let text = html;
  let previous: string;
  do {
    previous = text;
    text = text.replace(/<[^>]*>/g, "");
  } while (text !== previous);
  return text;
}

/**
 * Trim text to `max` characters for meta descriptions and titles.
 *
 * Breaks on the last word boundary so the result does not end mid-word, and
 * never splits a surrogate pair or leaves a dangling high surrogate, which
 * plain `substring` can do.
 */
export function truncateAtWord(text: string, max: number): string {
  const clean = text.trim();
  // Work in code points so an astral character is never cut in half.
  const chars = Array.from(clean);
  if (chars.length <= max) return clean;
  if (max <= 1) return "…".slice(0, max);

  // Reserve one code point for the ellipsis so the result never exceeds max.
  const limit = max - 1;
  const hard = chars.slice(0, limit).join("");
  const boundary = hard.lastIndexOf(" ");
  const cut = boundary > limit * 0.6 ? hard.slice(0, boundary) : hard;

  return `${cut.replace(/[\s,;:.\u2013\u2014-]+$/u, "") || hard}…`;
}

/**
 * One line of plain text from a markdown or HTML teaser.
 *
 * Markdown is removed structurally (links and images first, then line-leading
 * heading, quote and list markers) so `snake_case`, `C#` and `a > b` survive;
 * stripping those characters anywhere mangles ordinary prose.
 */
export function plainTeaser(teaser = ""): string {
  return stripHtmlToPlainText(teaser)
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s{0,3}#{1,6}\s+/gm, "")
    .replace(/^\s{0,3}>\s?/gm, "")
    .replace(/^\s{0,3}[-*+]\s+/gm, "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}
