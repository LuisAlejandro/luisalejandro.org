import assert from "node:assert/strict";

import React from "react";

// `tsconfig.json` keeps `jsx: "preserve"` for Next's compiler; tsx therefore
// emits `React.createElement` for the component. Expose React globally so the
// component module can resolve it when rendered outside Next.
(globalThis as unknown as { React: typeof React }).React = React;

import { renderToStaticMarkup } from "react-dom/server";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";

async function main() {
  // Loaded after the global is set, so the component's module scope finds it.
  const { CommandPalette } =
    await import("@components/common/Site/CommandPalette");

  const router = {
    back() {},
    forward() {},
    refresh() {},
    push() {},
    replace() {},
    prefetch() {},
    hmrRefresh() {},
  } as never;

  const html = renderToStaticMarkup(
    React.createElement(
      AppRouterContext.Provider,
      { value: router },
      React.createElement(CommandPalette)
    )
  );

  // The palette is shared by every page; its search field is the only ARIA
  // input field on the site.
  const input = html.match(/<input\b[^>]*>/)?.[0];
  assert.ok(input, "command palette renders its search field");
  assert.match(input, /role="combobox"/);

  // A combobox needs an accessible name. The visible placeholder is not one.
  const name = input.match(/\saria-label="([^"]*)"/)?.[1]?.trim() ?? "";
  assert.ok(
    name.length > 0,
    `palette combobox has no accessible name: ${input}`
  );
  assert.match(name, /search/i);

  console.log("commandPalette: ok");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
