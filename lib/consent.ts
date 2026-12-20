// Site policy, not a legal determination: EU/EEA, UK and Brazil.
const optIn = new Set(
  "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB BR".split(
    " "
  )
);

// The site consent dialog is not a Google-certified CMP. Fail closed for
// unknown locations and exclude CMP markets even with marketing enabled.
export function allowsAdSense(country: string | null) {
  const code = country?.toUpperCase() ?? "";
  return (
    /^[A-Z]{2}$/.test(code) &&
    code !== "XX" &&
    code !== "CH" &&
    (code === "BR" || !optIn.has(code))
  );
}

export function policyFor(country: string | null) {
  if (optIn.has(country?.toUpperCase() ?? "")) return "opt-in";
  return country === "US" ? "opt-out" : "none";
}

export type Choice = { analytics: boolean; marketing: boolean };
export const off: Choice = { analytics: false, marketing: false };
export const on: Choice = { analytics: true, marketing: true };
export const lifetime = 180 * 86400;
export const version = 1;

export function savedChoice(cookies: string): Choice | undefined {
  const value = cookies
    .split(/;\s*/)
    .find((c) => c.startsWith("site_consent="));
  if (!value) return;
  try {
    const { v, timestamp, analytics, marketing } = JSON.parse(
      decodeURIComponent(value.slice("site_consent=".length))
    );
    const age = Date.now() - timestamp;
    if (
      v === version &&
      typeof timestamp === "number" &&
      age >= 0 &&
      age < lifetime * 1000 &&
      typeof analytics === "boolean" &&
      typeof marketing === "boolean"
    )
      return { analytics, marketing };
  } catch {
    // Invalid cookies are not consent.
  }
  return undefined;
}

export function resolveConsent(
  policy: unknown,
  saved: Choice | undefined,
  gpc: boolean
) {
  gpc ||= policy === "blocked";
  const defaults = policy === "none" || policy === "opt-out" ? on : off;
  return {
    gpc,
    choice: gpc ? off : (saved ?? defaults),
    prompt: !gpc && !saved && policy === "opt-in",
  };
}
