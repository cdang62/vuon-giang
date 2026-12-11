import { defineConfig } from "vite";
import { resolve } from "node:path";

// Relative base so the built site works at https://<user>.github.io/<repo>/
// and on a custom domain without changes.
export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      // Every HTML page of the site
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        tree: resolve(import.meta.dirname, "tree.html"),
      },
    },
  },
});
