"use client";

import { useContext, useEffect, useRef } from "react";
import { ADSENSE_PUBLISHER_ID, ENV_NAME } from "@constants/constants";
import { articleAdBreaks } from "@lib/blogAds";
import { AdConsent } from "@side-effects/ConsentManager";
import styles from "./BlogAds.module.css";

const archiveSlot = process.env.NEXT_PUBLIC_ADSENSE_ARCHIVE_SLOT;
const layoutKey = process.env.NEXT_PUBLIC_ADSENSE_ARCHIVE_LAYOUT_KEY;
const articleSlots = [
  process.env.NEXT_PUBLIC_ADSENSE_ARTICLE_PRIMARY_SLOT,
  process.env.NEXT_PUBLIC_ADSENSE_ARTICLE_SECONDARY_SLOT,
];
const local = process.env.NODE_ENV !== "production" || ENV_NAME === "local";

// Work on the rendered article, never the source Markdown, feeds or JSON-LD.
function placements(prose: Element) {
  const breaks = new Map<number, Element>();
  let words = 0;
  for (const block of prose.children) {
    if (!block.matches("p,ul,ol,blockquote,h2,h3,h4,h5,h6")) continue;
    words += block.textContent?.match(/[\p{L}\p{N}]+/gu)?.length ?? 0;
    if (
      block.matches("p") &&
      !block.querySelector("img,video,iframe,svg") &&
      block.nextElementSibling?.matches("p,h2,h3,h4")
    )
      breaks.set(words, block);
  }
  return articleAdBreaks(words, [...breaks.keys()]).map((at) =>
    at === words ? prose.lastElementChild! : breaks.get(at)!
  );
}

type AdQueue = {
  requestNonPersonalizedAds?: number;
  push: (unit: object) => unknown;
};
let loader: Promise<void> | undefined;
function loadAdSense() {
  const host = window as Window & { adsbygoogle?: AdQueue };
  const queue: AdQueue = (host.adsbygoogle ??= [] as object[]);
  queue.requestNonPersonalizedAds = 1;
  loader ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.async = true;
    script.crossOrigin = "anonymous";
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_PUBLISHER_ID}`;
    script.onload = () => resolve();
    script.onerror = reject;
    document.head.append(script);
  });
  return loader.then(() => host.adsbygoogle!);
}

export function BlogAds({ archive = false }: { archive?: boolean }) {
  const allowed = useContext(AdConsent);
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const anchor = marker.current;
    if (!anchor) return;
    const preview =
      local && new URLSearchParams(location.search).get("ads") === "preview";
    const slots = archive ? [layoutKey && archiveSlot] : articleSlots;
    if (
      !preview &&
      (local ||
        !allowed ||
        location.hostname !== "luisalejandro.org" ||
        !slots[0])
    )
      return;
    const prose = anchor.previousElementSibling;
    const points = archive
      ? [anchor]
      : prose?.matches(".site-prose")
        ? placements(prose)
        : [];
    const containers: HTMLElement[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting || !target.isConnected) continue;
          observer.unobserve(target);
          if (target.clientWidth < 250) {
            target.remove();
            continue;
          }
          void loadAdSense()
            .then((queue) => {
              if (!target.isConnected) return;
              const unit = document.createElement("ins");
              unit.className = "adsbygoogle";
              unit.style.display = "block";
              unit.dataset.adClient = ADSENSE_PUBLISHER_ID;
              unit.dataset.adSlot = (target as HTMLElement).dataset.slot!;
              unit.dataset.adFormat = "fluid";
              if (archive) unit.dataset.adLayoutKey = layoutKey!;
              else unit.dataset.adLayout = "in-article";
              target.append(unit);
              queue.requestNonPersonalizedAds = 1;
              queue.push({});
            })
            .catch(() => target.remove());
        }
      },
      { rootMargin: "500px 0px" }
    );
    points.forEach((point, i) => {
      const slot = slots[i];
      if (
        !preview &&
        (!slot || !/^\d+$/.test(slot) || (i > 0 && slot === slots[0]))
      )
        return;
      const box = document.createElement("aside");
      box.className = styles.placement;
      box.setAttribute("aria-label", "Publicidad");
      box.lang = "es";
      box.dataset.nosnippet = "";
      point.after(box);
      containers.push(box);
      if (preview) {
        box.classList.add(styles.preview, "site-note");
        box.textContent =
          "Publicidad · Vista previa / " +
          (archive ? "In-feed" : `In-article ${i + 1}`);
      } else {
        box.dataset.slot = slot;
        observer.observe(box);
      }
    });
    return () => {
      observer.disconnect();
      containers.forEach((box) => box.remove());
    };
  }, [allowed, archive]);
  return <span hidden ref={marker} />;
}
