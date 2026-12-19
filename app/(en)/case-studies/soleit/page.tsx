import type { Metadata } from "next";

import { config } from "@constants/constants";

import {
  CaseStudyGallery,
  CaseStudyHero,
  CaseStudyVideo,
} from "@components/common/Site/CaseStudyMedia";
import { type PreviewImage, pageMeta } from "@lib/metadata";

import { CaseStudyHead } from "@components/common/Site/CaseStudyHead";
import { CaseStudySection } from "@components/common/Site/CaseStudySection";
import { PageEnd } from "@components/common/Site/PageEnd";
import { CaseStudyStats } from "@components/common/Site/CaseStudyStats";
import { SiteFooter } from "@components/common/Site/SiteFooter";
import { SiteHeader } from "@components/common/Site/SiteHeader";
import { SiteShell } from "@components/common/Site/SiteShell";

const gallery = [
  {
    src: "/images/case-studies/soleit-gallery-1.png",
    alt: "Patient registration form over the Soleit patient directory",
  },
  {
    src: "/images/case-studies/soleit-gallery-2.png",
    alt: "Patient details form with identity and contact fields",
  },
  {
    src: "/images/case-studies/soleit-gallery-3.png",
    alt: "User account editor with the role selector expanded",
  },
  {
    src: "/images/case-studies/soleit-gallery-4.png",
    alt: "Soleit sign-in screen",
  },
  {
    src: "/images/case-studies/soleit-gallery-5.png",
    alt: "New request showing separate options for the left and right foot",
  },
  {
    src: "/images/case-studies/soleit-gallery-6.png",
    alt: "Front and back views of the lower legs with marked areas on each sole",
  },
  {
    src: "/images/case-studies/soleit-gallery-7.png",
    alt: "Assessment form comparing the left and right foot side by side",
  },
  {
    src: "/images/case-studies/soleit-gallery-8.png",
    alt: "New request with a completed upload step",
  },
  {
    src: "/images/case-studies/soleit-gallery-9.png",
    alt: "Request list with color-coded status labels",
  },
];

// The study's own screenshot, absolutely addressed so it survives any host.
const pageImage: PreviewImage = {
  url: `${config.url}/images/case-studies/soleit-hero.png`,
  alt: "Soleit assessment showing marked areas on diagrams of the lower legs and soles of both feet",
};

export const metadata: Metadata = {
  ...pageMeta({
    title: "Soleit: Tekscan integration with Electron | Luis Alejandro",
    description:
      "How I led a team of three developers and connected a Tekscan plantar pressure platform in Chile to an Electron app using Python.NET and Socket.IO.",
    path: "/case-studies/soleit",
    image: pageImage,
    type: "article",
  }),
  keywords: [
    "Soleit",
    "kinesiology",
    "biomechanics",
    "Electron",
    "Ionic React",
    "hardware integration",
    "Tekscan",
    "plantar pressure",
    "Python.NET",
    "desktop app",
    "case study",
    "Luis Alejandro",
    "Python",
  ],
  alternates: {
    canonical: `${config.url}/case-studies/soleit`,
    types: {
      "text/markdown": [
        { url: "/case-studies/soleit.md", title: "Markdown twin" },
      ],
    },
  },
};

export default function SoleitPage() {
  return (
    <SiteShell header={<SiteHeader />} footer={<SiteFooter />}>
      <CaseStudyHead
        slug="soleit"
        year={2020}
        articleImage={pageImage.url}
        datePublished={null}
        subtitle="Soleit"
        title="Connecting a Tekscan pressure platform to Electron"
        description="I built the hardware integration in Venezuela. The only way I could test a live capture was to connect to a computer in Chile and ask someone to stand on the platform."
        team={[
          "Luis Alejandro Martínez",
          "Saraí Santiago",
          "Israel Lugo",
          "Sergi Prats",
        ]}
        deliverables={["Desktop app", "REST API", "Tekscan integration"]}
        links={[
          { text: "Client site", url: "https://soleit.app/en/how-it-works/" },
        ]}
      />

      <CaseStudyHero
        src="/images/case-studies/soleit-hero.png"
        alt={pageImage.alt}
      />

      <CaseStudySection index="01" label="My role">
        <p>
          In 2020, Soleit hired me as a contract technical lead for SoleTech
          2.0. I designed the application, divided the work among three other
          developers and supervised their implementation. I wrote the
          integration with the Tekscan plantar pressure platform myself.
        </p>
        <p>
          The team in Chile wanted clinicians to be able to open a patient
          record, capture pressure measurements and review the results in one
          application. Until then, parts of that workflow were manual and the
          analysis tools ran separately.
        </p>
      </CaseStudySection>

      <CaseStudySection index="02" label="The hardware">
        <p>
          We knew how to build a web interface. What we could not do from an
          ordinary browser was load the proprietary .NET library that controlled
          the USB platform. Electron let us keep our web stack and launch a
          separate Python process on the computer connected to the hardware.
        </p>
        <p>
          The manufacturer’s documentation did not tell me enough about the
          sequence of calls. How do you start a standing measurement? When can
          you stop a walking capture? How do you retrieve the recording once it
          stops? I had to work out that sequence by observing the SDK during
          live sessions.
        </p>
        <p>
          I treated the pressure values reported by the platform as inputs. My
          job was to control the capture and retrieve the data. I did not
          independently validate the clinical accuracy of those measurements.
        </p>
      </CaseStudySection>

      <CaseStudySection index="03" label="Architecture">
        <p>
          I used Python.NET to load the manufacturer’s DLL. The Python service
          initialized the sensor, set its sensitivity and read the dimensions of
          the pressure grid. The Ionic React interface could then request a
          capture without having to understand the SDK.
        </p>
        <figure className="site-case-figure">
          <figcaption className="site-note">
            Capture path on the clinic computer
          </figcaption>
          <ol className="mt-4 text-center">
            {[
              "Electron · Ionic React interface",
              "Socket.IO frames and recordings · HTTP controls",
              "Python service · Flask and Python.NET",
              "Manufacturer’s .NET SDK · USB",
              "Tekscan plantar pressure platform",
            ].map((layer, index) => (
              <li key={layer}>
                {index > 0 && (
                  <span className="block" aria-hidden="true">
                    ↕
                  </span>
                )}
                <span className="block border border-rule p-3">{layer}</span>
              </li>
            ))}
          </ol>
        </figure>
        <p>
          The distinction between a frame and a recording mattered. During a
          walking test, the interface needed a stream of frames to show pressure
          changing underfoot. At the end it needed the complete recording. I
          used separate Socket.IO events for those two jobs. Flask also handled
          HTTP requests such as stopping a capture.
        </p>
        <p>
          The application backend had a different job. A Node.js and Express
          REST API managed application records in PostgreSQL. It also queried
          DynamoDB for insole data and used Amazon S3 for files.
        </p>
        <CaseStudyVideo
          src="/images/case-studies/soleit-product.mov"
          label="SoleTech 2.0 desktop application walkthrough"
        />
      </CaseStudySection>

      <CaseStudySection index="04" label="Remote testing">
        <p>
          During a remote desktop session, I could operate the software, but
          someone in Chile had to step onto the platform or walk across it. If I
          wanted to change how the interface displayed a recording, asking that
          person to repeat the walk made it hard to compare one version with the
          next.
        </p>
        <p>
          I recorded the sensor data and replayed it locally. That gave me the
          same input for each change to the visualization. I still needed the
          real platform to test initialization, switching modes and stopping a
          live recording.
        </p>
        <p>
          That separation is what I would keep on another hardware project: use
          a recorded session to investigate how the software handles data, and
          reserve time with the device for questions only the device can answer.
        </p>
      </CaseStudySection>

      <CaseStudySection index="05" label="Results">
        <p>
          Soleit reached 150+ clinic subscriptions, and the platform supported
          1,000+ patient diagnoses. The application also helped Soleit secure
          its Series B funding round.
        </p>
        <CaseStudyStats
          items={[
            { value: "150+", lines: ["clinic subscriptions"] },
            { value: "1,000+", lines: ["patient diagnoses"] },
            { value: "Series B", lines: ["funding round"] },
          ]}
        />
        <CaseStudyGallery images={gallery} name="Soleit" />
      </CaseStudySection>
      <PageEnd
        num="06"
        note="30 minutes"
        lines={["Connecting an app", "to hardware?"]}
        primary={{ label: "Let's talk", href: "/contact" }}
        secondary={{ label: "More work", href: "/portfolio" }}
      />
    </SiteShell>
  );
}
