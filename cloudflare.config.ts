import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  accountId: "6013c5e70bc7b7edd13af857f0158499",
  worker: defineWorker({
    name: "parsona",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-11-17",
    observability: {
      enabled: true,
    },
    placement: {
      mode: "smart",
    },
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
    },
  }),
});
