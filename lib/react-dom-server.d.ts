// react-dom ships without type declarations in this project. The palette
// check only needs the server renderer's entry point.
declare module "react-dom/server" {
  import type { ReactElement } from "react";

  export function renderToStaticMarkup(element: ReactElement): string;
}
