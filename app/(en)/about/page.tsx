import type { Metadata } from "next";
import { pageMeta } from "@lib/metadata";
import { config } from "@constants/constants";
import Link from "next/link";

import { FaqList } from "@components/common/Site/FaqList";
import { PageEnd } from "@components/common/Site/PageEnd";
import { PageHero } from "@components/common/Site/PageHero";
import { SectionHeader } from "@components/common/Site/SectionHeader";
import { SiteMarkDraft } from "@components/common/Site/SiteMarkDraft";
import { SiteFooter } from "@components/common/Site/SiteFooter";
import { SiteHeader } from "@components/common/Site/SiteHeader";
import { SiteShell } from "@components/common/Site/SiteShell";
import { Arrow } from "@components/common/Site/Arrow";
import {
  generateAboutJsonLd,
  generateHomepageFaqJsonLd,
} from "@lib/structuredData";

export const metadata: Metadata = {
  ...pageMeta({
    title: "About | Luis Alejandro",
    description:
      "Senior full-stack engineer in Venezuela with 16+ years shipping production web apps. Now at Shokworks, building AI products in TypeScript, React, Next.js, and Python.",
    path: "/about",
  }),
  alternates: {
    canonical: `${config.url}/about`,
    types: {
      "text/markdown": [{ url: "/about.md", title: "Markdown twin" }],
    },
  },
};

const cal = "https://cal.com/martinezfaneyth";

const lead = "Hi, I'm Luis.";
const typed =
  "Senior full-stack engineer in Venezuela, shipping AI products for remote teams since 2009.";

const facts = [
  { label: "Based", value: "Maracay, Venezuela" },
  { label: "Languages", value: "Spanish · English (C2)" },
  { label: "Mode", value: "Remote · by contract" },
];

/** The story in dated beats; every fact here is from Luis's own record. */
const story = [
  {
    note: "2006 · Ubuntu Dapper",
    body: (
      <>
        I studied telecommunications engineering and spent more time at a
        terminal than at a circuit board: FrontPage pages on GeoCities, then
        OpenSuse, then Ubuntu Dapper, then WordPress and PHP, all out of
        curiosity. My thesis was a fibre network for a cable company, hundreds
        of calculations to reach 200,000 potential customers. There was no time
        to do them by hand, so I wrote the simulator that didn&apos;t exist yet,
        in PHP. It finished on time and scored 20 out of 20.
      </>
    ),
  },
  {
    note: "2009 → Caracas",
    body: (
      <>
        I joined CNTI, the institution behind Canaima GNU/Linux, as IT support;
        within months I was a developer, and then lead developer of versions
        3.0, 3.1, 4.0 and 4.1. Python, Debian packaging and Docker all came from
        there, along with a few nights asleep at the office out of pure
        enthusiasm. I announced a release on national TV, answered the
        president&apos;s questions about it, and spoke at DebConf12 in
        Nicaragua.
      </>
    ),
  },
  {
    note: "→ Maracay, remote",
    body: (
      <>
        Then my daughter was born and I moved home to Maracay. Every role since
        has been remote, with startups in Chile, the United States, Uruguay,
        Spain, Canada and Mexico. Working from Venezuela taught me that delivery
        depends on more than thinking, so the desk runs on a power generator and
        three internet providers.
      </>
    ),
  },
  {
    note: "2020 → hardware in Chile",
    body: (
      <>
        My proudest moment as a lead wasn&apos;t on TV. A Chilean startup needed
        a desktop app for a Tekscan plantar pressure platform. I wrote the
        Python integration from Venezuela while someone in Chile stood or walked
        on the platform during remote tests. Mid-roadmap, the staffing agency
        that hired us vanished with our pay. The client hired us directly, I
        took over development, and the{" "}
        <Link
          href="/case-studies/soleit"
          className="site-link site-link--inline"
        >
          product
        </Link>{" "}
        went on to 150+ clinic subscriptions and 1,000+ patient diagnoses.
      </>
    ),
  },
  {
    note: "2023 → now",
    body: (
      <>
        The work now is AI on enterprise data. At Shokworks I own the path from
        the Next.js interface to a LangGraph engine, and I review generated code
        with the same bar as code I typed. Collage Labs, the studio I founded in
        2020, is still where I lead delivery.
      </>
    ),
  },
];

/** The career as a changelog: one entry per move, newest last. */
const changelog = [
  {
    version: "v0.1",
    year: "2009",
    title: "Canaima GNU/Linux",
    body: "From IT support to lead developer of versions 3.0 to 4.1 of a Venezuelan government Linux distribution: Debian packaging, ISO builds, an installer and the repository the distribution ran on.",
    tags: ["Debian", "Python", "GTK", "Packaging"],
    link: { href: "/case-studies/canaima", label: "Read the case study" },
  },
  {
    version: "v1.0",
    year: "2018",
    title: "Leadbox, Canada",
    body: "Full-stack at an automotive dealership platform: a build queue that let any developer deploy more than a hundred sites, and a video generator that produced campaigns in minutes.",
    tags: ["Python", "Bash", "systemd", "Angular"],
    link: { href: "/portfolio#leadbox-build-queue", label: "See the project" },
  },
  {
    version: "v2.0",
    year: "2019",
    title: "Guayoyo, Uruguay",
    body: "From June 2019 to December 2021, vulnerability modules on the core index: a CVE, CPE and CWE source of truth behind a Flask API on Azure Kubernetes. The work opened enterprise sales and cut memory use by 66%.",
    tags: ["Python", "Flask", "MongoDB", "Azure"],
    link: {
      href: "/portfolio#howlermonkey-cve-indexer",
      label: "See the project",
    },
  },
  {
    version: "v3.0",
    year: "2020",
    title: "Collage Labs",
    body: "Founded in January 2020 and still running: delivery of custom web apps in React, Next.js, and Node or Django, with CI/CD and agile planning for a small cross-functional team.",
    tags: ["React", "Next.js", "Node.js", "Django"],
  },
  {
    version: "v4.0",
    year: "2020",
    title: "Soleit, Chile",
    body: "Contract technical lead for SoleTech 2.0. I designed the application, led three developers and connected a Tekscan pressure platform to Electron using Python.NET. Soleit reached 150+ clinic subscriptions and 1,000+ patient diagnoses. The app helped Soleit secure Series B funding.",
    tags: ["Electron", "React", "Node.js", "PostgreSQL"],
    link: { href: "/case-studies/soleit", label: "Read the case study" },
  },
  {
    version: "v5.0",
    year: "2022",
    title: "Wheel The World",
    body: "The Expedia integration that took hotel inventory from 2,000 to 600,000+ properties and raised Q1 2023 sales 39%. Shift-left tests cut a release from 20 minutes to 5, and the CI/CD rebuild cut deploys from 40 minutes to 10 and images from 1.5GB to 200MB.",
    tags: ["Next.js", "TypeScript", "React", "Go"],
    link: { href: "/case-studies/expedia", label: "Read the case study" },
  },
  {
    version: "v6.0",
    year: "2023",
    title: "C3 Canada",
    body: "From August 2023 to February 2026, alongside Shokworks: a zero-downtime migration of 28GB of legacy CRM data spanning 20 years, with custom Python ETL. It supported a 55% increase in new accounts and enterprise onboarding, including Rogers Communications.",
    tags: ["Python", "ETL", "CRM"],
  },
  {
    version: "v7.0",
    head: true,
    year: "Now",
    title: "Shokworks",
    body: "Senior full-stack since January 2023. LOSA is an aviation safety platform: Next.js 15 in front, Python, FastAPI, LangChain and LangGraph turning questions into DAX against Microsoft warehouses. Andromeda 360 is a multi-tenant AI SaaS with sales assistants on GPT-5.4 mini, on AWS EKS with FluxCD, Neo4j and RabbitMQ. The same stretch moved the team onto Claude Code and Cursor, with a review bar for generated code across four enterprise clients.",
    tags: ["Next.js", "Python", "LangGraph", "AWS"],
  },
];

/** Three words, three measures: what the work is held to. */
const principles = [
  { word: "Dependable.", note: "tests · fallbacks · cost limits" },
  { word: "Automated.", note: "containers · CI/CD · weekly builds" },
  { word: "Shipped.", note: "the demo is not the deliverable" },
];

const toolbox = [
  {
    group: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "Go", "SQL", "Bash"],
  },
  {
    group: "Front-end & desktop",
    items: ["Next.js", "React", "Tailwind", "Material UI", "Vue", "Electron"],
  },
  {
    group: "Back-end & data",
    items: [
      "Node.js",
      "Express",
      "FastAPI",
      "Django",
      "PostgreSQL",
      "RabbitMQ",
      "Neo4j",
    ],
  },
  {
    group: "AI",
    items: ["Claude Code", "Cursor", "LangChain", "LangGraph", "Agents"],
  },
  {
    group: "Containers & delivery",
    items: ["Docker", "Kubernetes", "FluxCD", "GitHub Actions", "AWS", "GCP"],
  },
  {
    group: "Linux & earlier",
    items: ["Debian packaging", "Flask", "GTK", "Azure", "PHP"],
  },
];

/** Personal posts, not work: what he does when nobody is paying. */
const offTheClock = [
  {
    title: "I run coding agents in parallel at home",
    body: "Four or five at once, without melting the machine or paying for cloud CI.",
    href: "/blog/posts/como-correr-4-5-agentes-de-codigo-en-paralelo-sin-quemar-tu-maquina-y-sin-pagar-ci-cloud",
  },
  {
    title: "I think songwriting explains code",
    body: "Structure as an emotional tool, not a template: what songs teach about programs.",
    href: "/blog/posts/la-estructura-como-herramienta-emocional-no-plantilla-lo-que-el-songwriting-le-ensena-a-tu-codigo",
  },
  {
    title: "I defend the grey",
    body: "A case for nuanced thinking in an age of noise, hot takes included.",
    href: "/blog/posts/elogio-del-gris-una-defensa-del-pensamiento-matizado-en-la-era-del-ruido",
  },
];

const faq = [
  {
    question: "Where are you based? Do you work remotely?",
    answer:
      "In Maracay, Venezuela, UTC−4 all year. Every role since Canaima has been remote, with teams in the Americas and Europe: asynchronous by default, with overlap hours when real time helps.",
  },
  {
    question: "Do you work white-label?",
    answer:
      "Yes. I work under NDA inside your tools and process, and your client deals with your team.",
  },
  {
    question: "What kind of projects do you take on?",
    answer:
      "Full-stack product builds, AI products on enterprise data, third-party integrations at scale, and CI/CD hardening. Long-term contracts and focused projects both work.",
  },
  {
    question: "Are you available for new projects?",
    answer:
      "Yes. A 30-minute call is enough to tell you whether I'm the right fit and when I could start.",
  },
];

const updated = { iso: "2026-11-19", label: "19 Nov 2026" };

const jsonLd = [
  generateAboutJsonLd(),
  generateHomepageFaqJsonLd(faq, "/about"),
];

export default function AboutPage() {
  return (
    <SiteShell header={<SiteHeader />} footer={<SiteFooter />}>
      {jsonLd.map((data, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(data).replace(/</g, "\\u003c"),
          }}
        />
      ))}

      <PageHero
        trail={[{ label: "About" }]}
        index="[About / 03]"
        lead={lead}
        typed={typed}
      >
        <dl className="site-spec" data-bp="dl.spec">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="site-note">{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
          <div>
            <dt className="site-note">Status</dt>
            <dd>
              <span
                className="site-contact-live"
                data-on="true"
                aria-hidden="true"
              />
              <span>Open to remote work</span>
            </dd>
          </div>
        </dl>
      </PageHero>

      {/* 01 — the story: a portrait frame beside the dated beats. */}
      <section className="site-section site-wrap">
        <SectionHeader num="01" label="Long story short" note="Maracay, VE" />
        <div className="site-grid site-about-story">
          <figure className="site-about-portrait" data-reveal="up">
            <div className="site-about-portrait__frame">
              <span className="site-note site-accent site-about-portrait__dim">
                ↤ 4 : 5 ↦
              </span>
              <SiteMarkDraft className="site-about-portrait__mark" />
            </div>
            <figcaption className="site-note">
              fig. 01 · the mark · draft
            </figcaption>
          </figure>

          <div className="site-about-story__text">
            <p className="site-h3 site-about-story__lead" data-reveal="lines">
              At 22 I shook hands with my country&apos;s president. Two years
              later I was unemployed, with a wife and a daughter.
            </p>
            <div className="site-about-story__body">
              {story.map((beat) => (
                <p key={beat.note} data-reveal="up">
                  <span className="site-note site-accent site-about-story__note">
                    {beat.note}
                  </span>
                  {beat.body}
                </p>
              ))}
              <p data-reveal="up">
                One rule above everything: moral leadership comes before
                technical leadership. Honesty, transparency, and saying so when
                I&apos;m wrong.
              </p>
              <p className="site-about-story__quote" data-reveal="up">
                <em>
                  Working for a Linux distribution was my dream job, and I can
                  still say it was the happiest I&apos;ve been with a job.
                </em>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — the changelog: one row per move, newest last. */}
      <section className="site-section site-wrap">
        <SectionHeader
          num="02"
          label="Changelog"
          note="git log --reverse --oneline"
        />
        <div className="site-process-line" data-draw />
        <ol className="site-about-log">
          {changelog.map((entry) => (
            <li
              key={entry.version}
              className="site-about-log__entry site-grid"
              data-reveal="up"
            >
              <span className="site-note site-about-log__v">
                {entry.version}
                {entry.head && <span className="site-accent"> (HEAD)</span>}
              </span>
              <span className="site-h3 site-about-log__year">{entry.year}</span>
              <h3 className="site-about-log__title">{entry.title}</h3>
              <div className="site-about-log__body">
                <p>{entry.body}</p>
                <ul className="site-about-log__tags" role="list">
                  {entry.tags.map((tag) => (
                    <li key={tag} className="site-note">
                      {tag}
                    </li>
                  ))}
                </ul>
                {entry.link && (
                  <Link
                    href={entry.link.href}
                    className="site-note site-link site-about-log__link"
                  >
                    {entry.link.label} <Arrow size="sm" />
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 03 — principles: three words that fill in as they scroll past. */}
      <section className="site-section site-wrap">
        <SectionHeader
          num="03"
          label="Principles"
          note="fig. 02 · spec → build"
        />
        <h2 className="sr-only">Principles</h2>
        {principles.map((principle, index) => (
          <div
            key={principle.word}
            className="site-about-wf"
            style={{ "--site-wf-step": index } as React.CSSProperties}
          >
            <p
              className="site-display site-about-wf__line"
              data-text={principle.word}
            >
              {principle.word}
            </p>
            <span className="site-note site-accent site-about-wf__dim">
              {principle.note}
            </span>
          </div>
        ))}
        <div className="site-grid site-about-principles">
          <p className="site-lead-type" data-reveal="up">
            A strong pipeline catches bugs before people do and gives the whole
            team its time back. On a new project I&apos;m the one checking that
            containers are in place and the build is as fast as the resources
            allow. Then I measure, after agreeing what we&apos;re measuring and
            why. Generated code gets the same review and tests as code I wrote
            by hand.
          </p>
        </div>
      </section>

      {/* 04 — toolbox: one row per area, the tools as pills. */}
      <section className="site-section site-wrap">
        <SectionHeader
          num="04"
          label="Toolbox"
          note="Every tool here shipped on a real project"
        />
        <dl className="site-about-tools">
          {toolbox.map((row) => (
            <div
              key={row.group}
              className="site-about-tools__row site-grid"
              data-reveal="up"
            >
              <dt className="site-note text-ink">{row.group}</dt>
              <dd>
                <ul className="site-about-tools__stack" role="list">
                  {row.items.map((item) => (
                    <li key={item} className="site-pill">
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
        <p className="site-note site-about-tools__foot" data-reveal="up">
          Industries so far: government · cybersecurity · automotive ·
          healthtech · travel &amp; accessibility · aviation · CRM · AI products
        </p>
      </section>

      {/* 05 — off the clock: three posts that are not about work. */}
      <section className="site-section site-wrap">
        <SectionHeader
          num="05"
          label="Off the clock"
          note={
            <Link href="/blog" className="site-link">
              All posts <Arrow size="sm" />
            </Link>
          }
        />
        <ul className="site-about-off site-grid" role="list">
          {offTheClock.map((item, index) => (
            <li key={item.href} data-reveal="up">
              <Link href={item.href} className="site-about-off__link">
                <span className="site-note site-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="site-h3 site-about-off__title">{item.title}</h3>
                <p className="site-about-off__body">{item.body}</p>
                <span className="site-note site-about-off__more">
                  Read on the blog (ES) <Arrow size="sm" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 06 — FAQ, the same rows as the contact page. */}
      <section className="site-section site-wrap">
        <SectionHeader
          num="06"
          label="FAQ"
          note={
            <>
              Updated · <time dateTime={updated.iso}>{updated.label}</time>
            </>
          }
        />
        <FaqList items={faq} />
      </section>

      <PageEnd
        num="07"
        note="30 minutes"
        lines={["That's me.", "Your turn."]}
        primary={{ label: "Book a 30-min call", href: cal }}
        secondary={{ label: "Download CV (PDF)", href: "/files/resume.pdf" }}
      />
    </SiteShell>
  );
}
