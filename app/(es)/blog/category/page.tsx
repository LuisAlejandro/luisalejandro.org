import { Metadata } from "next";
import { notFound } from "next/navigation";

import { TopicCards } from "@components/Blog/TopicCards";
import { DetailHead } from "@components/common/Site/DetailHead";
import { SectionHeader } from "@components/common/Site/SectionHeader";
import { pageMeta } from "@lib/metadata";
import { SiteFooter } from "@components/common/Site/SiteFooter";
import { SiteHeader } from "@components/common/Site/SiteHeader";
import { SiteShell } from "@components/common/Site/SiteShell";
import { config } from "@constants/constants";
import { getBlogArchive, shouldAssertArchive } from "@lib/api";
import { logError } from "@lib/logger";

// Metadata for the categories page
export const metadata: Metadata = {
  ...pageMeta({
    title: "Temas del blog | Luis Alejandro",
    description:
      "Explora las guías de Luis Alejandro sobre programación, inteligencia artificial, Linux, desarrollo frontend y DevOps. Encuentra artículos por tema.",
    path: "/blog/category",
    locale: "es_VE",
  }),
  authors: [{ name: config.author.name }],
  alternates: {
    canonical: `${config.url}/blog/category`,
    types: {
      "text/markdown": [
        {
          url: "/blog/category.md",
          title: "Markdown twin",
        },
      ],
    },
  },
};

export default async function CategoriesPage() {
  let archive: Awaited<ReturnType<typeof getBlogArchive>>["archive"];
  try {
    ({ archive } = await getBlogArchive());
  } catch (error) {
    logError("blog-categories-page", error);
    throw error;
  }

  // An empty archive is a Cosmic outage, not "no topics exist" — but only when
  // Cosmic is configured. A keyless CI build has no data and must never deploy.
  if (shouldAssertArchive(archive.rows.length)) {
    throw new Error("Blog archive unavailable");
  }
  if (archive.topics.length === 0) notFound();

  return (
    <SiteShell header={<SiteHeader />} footer={<SiteFooter />}>
      <section className="site-wrap">
        <DetailHead
          trail={[{ label: "Blog", href: "/blog" }, { label: "Temas" }]}
          index="[Blog / Temas]"
          title="Temas."
          lead={`${archive.topics.length} temas en ${archive.specs.entries} artículos.`}
        />
      </section>

      <section className="site-section site-wrap site-blog-tail">
        <SectionHeader
          num="01"
          label="Todos los temas"
          note="por número de artículos"
        />
        <TopicCards topics={archive.topics} />
      </section>
    </SiteShell>
  );
}
