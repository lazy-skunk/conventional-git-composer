import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "conventional-git-composer",
    compatibilityDate: "2026-10-31",
    assets: {
      notFoundHandling: "single-page-application",
    },
  },
});
