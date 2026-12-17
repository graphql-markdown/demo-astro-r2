import { bindings, defineConfig } from "cf/config";

// The Worker that `npm run build` produces and `npm run deploy` ships.
//
// The same bucket is declared in wrangler.jsonc, which only serves Node:
// generation and the content loader reach R2 through Wrangler's
// `getPlatformProxy()`, which cannot read this file, and neither `cf` nor the
// Vite plugin has an equivalent. Keep the bucket name in sync.
export default defineConfig({
  worker: {
    name: "demo-astro-r2",
    compatibilityDate: "2026-08-28",
    compatibilityFlags: ["nodejs_compat"],
    observability: { enabled: true },
    env: {
      DOCS: bindings.r2({ name: "graphql-markdown-demo-docs" }),
    },
  },
});
