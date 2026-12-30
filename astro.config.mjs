// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: `${(process.env.BASE_PATH || "/").replace(/\/$/, "")}/`,
  trailingSlash: "always",
  vite: {
    plugins: [tailwindcss()],
  },
});

