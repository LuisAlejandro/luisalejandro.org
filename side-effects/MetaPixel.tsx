"use client";

import { META_PIXEL_ID } from "@constants/constants";
import { setPixel } from "@lib/pixel";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
export default function MetaPixel() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [pixel, setReady] = useState<typeof import("react-facebook-pixel")>();

  useEffect(() => {
    let cancelled = false;
    let active: typeof pixel;
    void import("react-facebook-pixel").then(({ default: tracker }) => {
      if (cancelled) return;
      tracker.init(META_PIXEL_ID, undefined, {
        autoConfig: true,
        debug: false,
      });
      tracker.grantConsent();
      active = tracker;
      setPixel(tracker);
      setReady(tracker);
    });
    return () => {
      cancelled = true;
      setPixel();
      active?.revokeConsent();
    };
  }, []);

  useEffect(() => {
    pixel?.pageView();
  }, [pathname, searchParams, pixel]);

  return null;
}
