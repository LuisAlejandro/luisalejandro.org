import type { ReactNode } from "react";

import { DetailHead } from "@components/common/Site/DetailHead";
import { Arrow } from "@components/common/Site/Arrow";
import { generateCaseStudyJsonLd } from "@lib/structuredData";

type CaseStudyHeadProps = {
  slug?: string;
  year: number;
  articleImage?: string;
  datePublished?: string | null;
  subtitle: string;
  title: string;
  description: ReactNode;
  team: string[];
  deliverables: string[];
  links: { text: string; url: string }[];
};

/** The dossier opening: the shared detail head with the project facts. */
export function CaseStudyHead({
  slug,
  year,
  articleImage,
  datePublished,
  subtitle,
  title,
  description,
  team,
  deliverables,
  links,
}: CaseStudyHeadProps) {
  const jsonLd = slug
    ? generateCaseStudyJsonLd({
        slug,
        subtitle,
        title,
        description: typeof description === "string" ? description : "",
        year,
        image: articleImage,
        datePublished,
      })
    : null;

  return (
    <section className="site-wrap">
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <DetailHead
        trail={[
          { label: "Portfolio", href: "/portfolio" },
          { label: "Case study" },
        ]}
        index={`[Case study / ${year}]`}
        eyebrow={subtitle}
        title={title}
        lead={description}
      >
        <dl className="site-spec">
          <div>
            <dt className="site-note">Year</dt>
            <dd>{year}</dd>
          </div>
          <div>
            <dt className="site-note">Team</dt>
            <dd>{team.join(", ")}</dd>
          </div>
          <div className="site-spec__wide">
            <dt className="site-note">Deliverables</dt>
            <dd>{deliverables.join(" · ")}</dd>
          </div>
          {links.length > 0 && (
            <div>
              <dt className="site-note">Links</dt>
              <dd className="site-spec__links">
                {links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    className="site-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.text} <Arrow kind="external" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ))}
              </dd>
            </div>
          )}
        </dl>
      </DetailHead>
    </section>
  );
}
