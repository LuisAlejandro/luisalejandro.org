import { canonicalHostnameUrl } from "@constants/constants";
import { permanentRedirect } from "next/navigation";
import { getBlogArchive, getPublishedPostsForCategoryTwin } from "@lib/api";
import { topicRedirect } from "@lib/blogTopics";
import { formatTwin } from "@lib/markdown/formatTwin";
import markdownToHtml from "@lib/markdownToHtml";
import { stripHtmlToPlainText } from "@lib/plainText";

async function teaserFromPost(post: {
  metadata?: { teaser?: string };
}): Promise<string> {
  const rawTeaser = post.metadata?.teaser || "";
  if (!rawTeaser.trim()) {
    return "";
  }
  const teaserHtml = rawTeaser.startsWith("<")
    ? rawTeaser
    : await markdownToHtml(rawTeaser);
  return stripHtmlToPlainText(teaserHtml).trim();
}

export async function buildBlogCategoryTwin(
  categorySlug: string
): Promise<string | null> {
  const { archive } = await getBlogArchive();
  const destination = topicRedirect(categorySlug, archive.rows, true);
  if (destination) permanentRedirect(destination);
  const topic = archive.topics.find((t) => t.slug === categorySlug);
  const { categoryPosts, categoryName } =
    (await getPublishedPostsForCategoryTwin(categorySlug)) || {};

  // The HTML route 404s for a topic with no published posts; a twin that
  // answered 200 for the same URL would advertise a dead link.
  if (!categoryName || (categoryPosts || []).length === 0) {
    return null;
  }

  const canonicalUrl = `${canonicalHostnameUrl}/blog/category/${categorySlug}`;
  const lines = await Promise.all(
    (categoryPosts || []).map(
      async (post: {
        title?: string;
        slug?: string;
        created_at?: string;
        metadata?: { teaser?: string };
      }) => {
        const url = `${canonicalHostnameUrl}/blog/posts/${post.slug}`;
        const teaser = await teaserFromPost(post);
        let date = "";
        if (post.created_at) {
          const parsed = new Date(post.created_at);
          if (!Number.isNaN(parsed.getTime())) {
            date = parsed.toISOString().split("T")[0];
          }
        }
        const heading = `### [${post.title}](${url})${date ? ` — ${date}` : ""}`;
        return teaser ? `${heading}\n\n${teaser}` : heading;
      }
    )
  );

  const body = [topic?.description, ...lines].filter(Boolean).join("\n\n");
  return formatTwin(topic?.title ?? categoryName, canonicalUrl, body);
}
