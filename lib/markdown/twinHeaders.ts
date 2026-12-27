export const discoveryLinks =
  '</llms.txt>; rel="describedby"; type="text/markdown", </.well-known/api-catalog>; rel="api-catalog"';

const headers = {
  "Content-Type": "text/markdown; charset=utf-8",
  "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
  "CDN-Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
  "Netlify-CDN-Cache-Control":
    "public, s-maxage=3600, stale-while-revalidate=86400",
  "Cache-Tag": "markdown-twin, content",
  "Netlify-Cache-Tag": "markdown-twin, content",
  Vary: "Accept, Accept-Encoding",
};

export function twinMarkdownHeaders(origin: string, path: string[]) {
  const slug =
    path.length === 1 && path[0] === "index"
      ? ""
      : path.map(encodeURIComponent).join("/");
  return {
    ...headers,
    Link: `${discoveryLinks}, <${origin}/${slug}>; rel="canonical"`,
  };
}
