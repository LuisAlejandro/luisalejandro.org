import type { Metadata } from "next";
import { pageMeta } from "@lib/metadata";
import { config } from "@constants/constants";

import { DocSection } from "@components/common/Site/DocSection";
import { PageEnd } from "@components/common/Site/PageEnd";
import { PageHero } from "@components/common/Site/PageHero";
import { SiteFooter } from "@components/common/Site/SiteFooter";
import { SiteHeader } from "@components/common/Site/SiteHeader";
import { SiteShell } from "@components/common/Site/SiteShell";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Privacy | Luis Alejandro",
    description:
      "How this site handles contact form submissions, analytics, advertising and cookies, and how to change your tracking preferences.",
    path: "/privacy",
  }),
  alternates: {
    canonical: `${config.url}/privacy`,
    types: {
      "text/markdown": [{ url: "/privacy.md", title: "Markdown twin" }],
    },
  },
};

const email = "luis@luisalejandro.org";

const sections = [
  {
    id: "brief",
    num: "01",
    title: "The contact form",
    body: [
      "When you send a brief, this site keeps your name, email, company if you gave one, what you said you need, your timeline, whether you asked for an NDA, and the brief itself.",
      "It is used to reply to you and to keep the lead on record. Nothing else. It is not added to a marketing list, it is not sold, and it is not used to profile you.",
      "The email is sent through Amazon SES. Submissions also pass through reCAPTCHA, which is operated by Google under its own privacy terms.",
    ],
  },
  {
    id: "analytics",
    num: "02",
    title: "Analytics and advertising",
    body: [
      "Google Analytics measures visits. Meta Pixel sends page views and selected clicks to Meta for advertising. Both may set cookies. We use Cloudflare’s country code to decide whether to ask first. In the EU/EEA, UK and Brazil these tools are off until you opt in. Elsewhere, including when the country is unknown, they may run by default. Global Privacy Control turns both off.",
      "Blog pages may show non-personalized Google AdSense ads when advertising is enabled. Google may use cookies and process your IP address for ad delivery, frequency limits and fraud prevention. Global Privacy Control or turning off advertising in Cookie preferences stops these requests. We do not request ads in the EEA, UK or Switzerland, or if we cannot determine your country.",
    ],
  },
  {
    id: "cookies",
    num: "03",
    title: "Cookies",
    body: [
      "Cookie preferences in the footer lets you change or withdraw your choice. The site_consent cookie remembers explicit choices for 180 days. Turning a tool off removes its accessible first-party tracking cookies and may reload the page. Sentry receives error reports without session replay.",
    ],
  },
  {
    id: "rights",
    num: "04",
    title: "Your data, your call",
    body: [
      `Ask for a copy of what was kept about you, or ask for it to be deleted, by writing to ${email}. Requests are answered within 30 days.`,
      "This site does not knowingly collect data from children, and does not run any automated decision-making about you.",
    ],
  },
  {
    id: "changes",
    num: "05",
    title: "Changes",
    body: [
      "If this page changes materially, the revision line at the bottom changes with it. The page is intentionally short: there is very little to disclose.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <SiteShell header={<SiteHeader />} footer={<SiteFooter />}>
      <PageHero
        trail={[{ label: "Privacy" }]}
        index="[Privacy / 05]"
        lead="Privacy."
        typed="What this site keeps and how to control tracking."
        still
      />

      {sections.map((section) => (
        <DocSection key={section.id} num={section.num} label={section.title}>
          {section.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </DocSection>
      ))}

      <PageEnd
        num="06"
        note="Revision · as deployed"
        lines={["Questions about", "your data?"]}
        primary={{ label: "Write to me", href: `mailto:${email}` }}
        secondary={{ label: "Send a brief", href: "/contact" }}
      />
    </SiteShell>
  );
}
