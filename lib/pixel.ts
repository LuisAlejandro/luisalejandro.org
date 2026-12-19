"use client";

// Only the consent-gated MetaPixel component registers an initialized tracker.
let pixel: typeof import("react-facebook-pixel") | undefined;

export function setPixel(value?: typeof pixel) {
  pixel = value;
}

export function trackPixelEvent(eventName: string, data = {}) {
  pixel?.trackCustom(eventName, data);
}
