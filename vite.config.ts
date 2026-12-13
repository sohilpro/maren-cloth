/// <reference types="vitest" />

import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import analog from "@analogjs/platform";
import angular from "@analogjs/vite-plugin-angular";
import nitro from "@analogjs/vite-plugin-nitro";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  build: {
    target: ["es2020"],
  },
  resolve: {
    mainFields: ["module"],
  },
  plugins: [
    analog({
      prerender: {
        routes: [
          "/",
          "/collection",
          "/lookbook",
          "/about",
          "/checkout",
          ...[
            "harbour-coat",
            "cellar-trench",
            "chalk-shirt",
            "night-blazer",
            "moss-overshirt",
            "monolith-hoodie",
            "atelier-tee",
            "pleat-trouser",
            "selvedge-denim",
            "monolith-derby",
            "travertine-tote",
            "merino-knit",
          ].map((s) => `/products/${s}`),
        ],
        sitemap: { host: "https://example.com" },
      },
    }),
    angular({ liveReload: false }),
    nitro(),
    tailwindcss(),
  ],
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["src/test-setup.ts"],
    include: ["**/*.spec.ts"],
    reporters: ["default"],
  },
}));
