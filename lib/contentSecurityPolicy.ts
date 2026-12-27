// Snapshot of https://www.google.com/supported_domains (2026-12-27).
// CSP cannot wildcard a public suffix. Review changes before adding hosts.
const googleImages =
  `ad ae al am as at az ba be bf bg bi bj bs bt by ca cat cd cf cg ch ci cl cm
cn co.ao co.bw co.ck co.cr co.id co.il co.in co.jp co.ke co.kr co.ls co.ma
co.mz co.nz co.th co.tz co.ug co.uk co.uz co.ve co.vi co.za co.zm co.zw com
com.af com.ag com.ar com.au com.bd com.bh com.bn com.bo com.br com.bz
com.co com.cu com.cy com.do com.ec com.eg com.et com.fj com.gh com.gi
com.gt com.hk com.jm com.kh com.kw com.lb com.ly com.mm com.mt com.mx
com.my com.na com.ng com.ni com.np com.om com.pa com.pe com.pg com.ph
com.pk com.pr com.py com.qa com.sa com.sb com.sg com.sl com.sv com.tj
com.tr com.tw com.ua com.uy com.vc com.vn cv cz de dj dk dm dz ee es fi fm
fr ga ge gg gl gm gr gy hn hr ht hu ie im iq is it je jo kg ki kz la li lk
lt lu lv md me mg mk ml mn mu mv mw ne nl no nr nu pl pn ps pt ro rs ru rw
sc se sh si sk sm sn so sr st td tg tl tm tn to tt vu ws`
    .split(/\s+/)
    .map((suffix) => `https://www.google.${suffix}`)
    .join(" ");

export function contentSecurityPolicy(blog: boolean) {
  const ads = blog ? " https://pagead2.googlesyndication.com" : "";
  const tpc = blog ? " https://tpc.googlesyndication.com" : "";
  const ep1 = blog ? " https://ep1.adtrafficquality.google" : "";
  const ep2 = blog ? " https://ep2.adtrafficquality.google" : "";
  const adFrames = blog ? " https://googleads.g.doubleclick.net" : "";
  const tracking =
    "https://*.google-analytics.com https://*.analytics.google.com";
  const doubleClick = "https://*.doubleclick.net https://*.g.doubleclick.net";

  return [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://connect.facebook.net https://www.google.com https://www.gstatic.com https://static.cloudflareinsights.com https://googleads.g.doubleclick.net https://www.googleadservices.com${ads}${ep2}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: https://imgix.cosmicjs.com https://cdn.cosmicjs.com https://www.facebook.com ${googleImages} ${tracking} ${doubleClick}${ads}${tpc}${ep1}`,
    "font-src 'self' data:",
    `connect-src 'self' ${tracking} https://analytics.google.com https://www.googletagmanager.com https://www.facebook.com https://*.ingest.sentry.io https://cloudflareinsights.com ${doubleClick} https://www.google.com${ads}${ep1}`,
    `frame-src https://www.google.com https://www.gstatic.com https://td.doubleclick.net${adFrames}${tpc}${ads}${ep2}`,
    "frame-ancestors 'self'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; ");
}
