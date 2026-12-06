// Dev-server + multi-page build config for the static site.
// The site itself has no runtime dependencies; this is tooling only.

import { resolve } from "node:path";
import { defineConfig } from "vite";

const pages = [
  "index",
  "education",
  "activities",
  "projects",
  "plans",
  "contact",
].map((p) => resolve(`${p}.html`));

export default defineConfig({
  base: "./",
  server: { host: true },
  preview: { host: true },
  build: {
    rollupOptions: {
      input: pages,
    },
  },
});
