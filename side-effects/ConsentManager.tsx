"use client";

import Script from "next/script";
import {
  createContext,
  type ReactNode,
  Suspense,
  useEffect,
  useRef,
  useState,
} from "react";
import { ENV_NAME, GA_MEASUREMENT_ID } from "@constants/constants";
import {
  type Choice,
  lifetime,
  off,
  on,
  resolveConsent,
  savedChoice,
  version,
} from "@lib/consent";
import MetaPixel from "./MetaPixel";

function clearCookies(choice: Choice) {
  const host = location.hostname.split(".");
  for (const pair of document.cookie.split(/;\s*/)) {
    const name = pair.split("=")[0];
    if (
      (!choice.analytics && /^(_ga($|_)|_gid$|_gat($|_))/.test(name)) ||
      (!choice.marketing && /^(?:_fb[pc]|__gads|__gpi|__eoi)$/.test(name)) ||
      name === "CookieConsent"
    ) {
      const remove = `${name}=; Path=/; Max-Age=0`;
      document.cookie = remove;
      for (let i = 0; i < host.length - 1; i++) {
        document.cookie = `${remove}; Domain=${host.slice(i).join(".")}`;
      }
    }
  }
}

export const AdConsent = createContext(false);

export default function ConsentManager({
  lang,
  children,
}: {
  lang: "en" | "es";
  children: ReactNode;
}) {
  const [adsAllowed, setAdsAllowed] = useState(false);
  const es = lang === "es";
  const [ready, setReady] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [choice, setChoice] = useState(off);
  const [prompt, setPrompt] = useState(false);
  const [gpc, setGpc] = useState(false);
  const [draft, setDraft] = useState(off);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const globalOptOut =
      "globalPrivacyControl" in navigator &&
      navigator.globalPrivacyControl === true;
    async function init() {
      let policy: unknown;
      try {
        const response = await fetch("/api/consent", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (response.ok) {
          const data = await response.json();
          policy = data.policy;
          if (!controller.signal.aborted) setAdsAllowed(data.ads === true);
        }
      } catch {
        // Request failure is not a successful unknown-country response.
      }
      if (controller.signal.aborted) return;
      const result = resolveConsent(
        policy,
        savedChoice(document.cookie),
        globalOptOut
      );
      clearCookies(result.choice);
      setReady(true);
      setGpc(result.gpc);
      setDraft(result.choice);
      setChoice(result.choice);
      setPrompt(result.prompt);
    }
    void init();
    return () => controller.abort();
  }, []);

  function customize() {
    dialog.current?.showModal();
  }

  useEffect(() => {
    window.addEventListener("cookie-preferences", customize);
    return () => window.removeEventListener("cookie-preferences", customize);
  }, []);

  function save(next: Choice) {
    if (!ready || gpc) return;
    const value = encodeURIComponent(
      JSON.stringify({ v: version, timestamp: Date.now(), ...next })
    );
    document.cookie = `site_consent=${value}; Path=/; Max-Age=${lifetime}; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
    const stored = savedChoice(document.cookie);
    const failed =
      stored?.analytics !== next.analytics ||
      stored.marketing !== next.marketing;
    setError(failed);
    clearCookies(next);
    setDraft(next);
    setChoice(next);
    setPrompt(false);
    dialog.current?.close();
    // Unmounting a script cannot remove its global handlers.
    if (
      (choice.analytics && !next.analytics) ||
      (choice.marketing && !next.marketing)
    ) {
      if (!next.analytics && GA_MEASUREMENT_ID)
        Object.assign(window, { [`ga-disable-${GA_MEASUREMENT_ID}`]: true });
      if (!failed) location.reload();
    }
  }

  const title = es ? "Preferencias de cookies" : "Cookie preferences";
  const message = es
    ? "Medimos las visitas con Google Analytics. Usamos Meta Pixel y Google AdSense para publicidad."
    : "We measure visits with Google Analytics. We use Meta Pixel and Google AdSense for advertising.";
  const privacy = (
    <a className="underline" href="/privacy">
      {es ? "Privacidad" : "Privacy policy"}
    </a>
  );
  const button = "cursor-pointer rounded-full border px-3 py-2 hover:underline";
  return (
    <>
      <AdConsent.Provider
        value={ready && adsAllowed && !gpc && choice.marketing}
      >
        {children}
      </AdConsent.Provider>
      {choice.analytics && GA_MEASUREMENT_ID && ENV_NAME !== "local" && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="lazyOnload"
          />
          <Script id="google-analytics" strategy="lazyOnload">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${GA_MEASUREMENT_ID}');
      `}</Script>
        </>
      )}
      {choice.marketing && ENV_NAME !== "local" && (
        <Suspense fallback={null}>
          <MetaPixel />
        </Suspense>
      )}
      {(prompt || error) && (
        <aside
          aria-label={title}
          className="fixed right-3 bottom-3 z-[60] max-w-[min(26rem,94vw)] rounded-xl border bg-[#f4f4f0] p-4 text-sm text-black shadow-lg"
        >
          {error && (
            <p role="alert">
              {es
                ? "No se guardaron las preferencias. Permite cookies propias para guardarlas."
                : "Preferences not saved. Allow first-party cookies to save them."}
            </p>
          )}
          <p>
            {message} {privacy}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button className={button} onClick={() => save(off)}>
              {es ? "Rechazar todo" : "Reject all"}
            </button>
            <button className={button} onClick={customize}>
              {es ? "Personalizar" : "Customize"}
            </button>
            <button className={button} onClick={() => save(on)}>
              {es ? "Aceptar todo" : "Accept all"}
            </button>
          </div>
        </aside>
      )}
      <dialog
        id="cookie-preferences"
        ref={dialog}
        onClose={() => setDraft(choice)}
        aria-labelledby="cookie-title"
        className="m-auto max-w-[min(26rem,94vw)] rounded-xl border bg-[#f4f4f0] p-5 text-sm text-black backdrop:bg-black/30"
      >
        <h2 id="cookie-title" className="mb-3 text-lg font-bold">
          {title}
        </h2>
        <p>
          {message} {privacy}
        </p>
        <p className="my-3">
          {es ? "Esenciales: siempre activas" : "Essential: always on"}
        </p>
        {!ready && <p role="status">{es ? "Cargando…" : "Loading…"}</p>}
        {gpc && (
          <p>
            {es
              ? "Global Privacy Control bloquea el seguimiento opcional."
              : "Global Privacy Control blocks optional tracking."}
          </p>
        )}
        <label className="block py-2">
          <input
            type="checkbox"
            disabled={gpc}
            checked={draft.analytics}
            onChange={(e) =>
              setDraft({ ...draft, analytics: e.target.checked })
            }
          />{" "}
          Google Analytics
        </label>
        <label className="block py-2">
          <input
            type="checkbox"
            disabled={gpc}
            checked={draft.marketing}
            onChange={(e) =>
              setDraft({ ...draft, marketing: e.target.checked })
            }
          />{" "}
          Meta Pixel + Google AdSense
        </label>
        <div className="mt-3 flex flex-wrap gap-2">
          <button className={button} onClick={() => dialog.current?.close()}>
            {es ? "Cancelar" : "Cancel"}
          </button>
          {ready && !gpc && (
            <button className={button} onClick={() => save(draft)}>
              {es ? "Guardar preferencias" : "Save preferences"}
            </button>
          )}
        </div>
      </dialog>
    </>
  );
}
