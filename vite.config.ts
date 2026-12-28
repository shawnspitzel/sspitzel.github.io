import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "./",
  build: { rollupOptions: { input: ["index.html", "projects.html", "research.html", "resume.html"] } },
  plugins: [
    tailwindcss(),
    {
      name: "render-blocking-entry",
      transformIndexHtml: {
        order: "post",
        handler: (html) => html.replaceAll('<script type="module"', '<script type="module" blocking="render"'),
      },
    },
  ],
});
