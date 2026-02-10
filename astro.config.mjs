// @ts-check
import { defineConfig } from "astro/config";
import db from "@astrojs/db";
import svelte from "@astrojs/svelte";
import tailwind from "@astrojs/tailwind"; // Usamos la integración clásica
import node from "@astrojs/node";

// https://astro.build/config
export default defineConfig({
  adapter: node({
    mode: "standalone",
  }),
  integrations: [
    db(),
    svelte(),
    tailwind(), // <--- Aquí va Tailwind en la versión 3
  ],
});
