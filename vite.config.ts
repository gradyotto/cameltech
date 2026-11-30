// @lovable.dev/vite-tanstack-config already includes TanStack devtools, tanstackStart, viteReact,
// tailwindcss, tsConfigPaths, nitro, VITE_* env injection, @ path alias, dedupe, error loggers and
// sandbox detection — do NOT add them manually. Never set ssr.external or resolve.external, and
// never add compression plugins.
import path from "node:path";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  vite: {
    resolve: {
      // React Email's htmlparser2 needs entities v4.5.0 deep imports.
      alias: [
        { find: "entities/lib/decode.js", replacement: path.resolve(__dirname, "node_modules/entities/lib/decode.js") },
        { find: "entities/lib/encode.js", replacement: path.resolve(__dirname, "node_modules/entities/lib/encode.js") },
        { find: /^entities$/, replacement: path.resolve(__dirname, "node_modules/entities") },
      ],
    },
  },
});
