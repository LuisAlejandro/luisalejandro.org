import type { ReactNode } from "react";
import { FacebookMeta } from "@components/common/Site/FacebookMeta";
import ConsentManager from "@side-effects/ConsentManager";

import "@styles/tailwind.css";

export function RootDocument({
  lang,
  children,
}: {
  lang: "en" | "es";
  children: ReactNode;
}) {
  return (
    <html
      lang={lang}
      prefix="og: http://ogp.me/ns# fb: http://ogp.me/ns/fb# dcterms: http://purl.org/dc/terms/#"
    >
      <body className="cursor-default overflow-x-hidden antialiased">
        <FacebookMeta />
        <ConsentManager lang={lang}>{children}</ConsentManager>
      </body>
    </html>
  );
}
