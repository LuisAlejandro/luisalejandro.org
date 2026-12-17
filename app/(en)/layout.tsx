import type { ReactNode } from "react";

import { RootDocument } from "@components/common/Site/RootDocument";
import { rootMetadata, rootViewport } from "@lib/rootMetadata";

export const metadata = rootMetadata;
export const viewport = rootViewport;

export default function EnRootLayout({ children }: { children: ReactNode }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
