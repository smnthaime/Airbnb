import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { cpSync, existsSync, renameSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join, resolve } from "node:path";
import { escapeHtml, readWebProject, webPageModule } from "./scripts/lib/web-project.mjs";

export default defineConfig(({ isPreview }) => {
  const root = fileURLToPath(new URL(".", import.meta.url));
  let web = null;
  if (!isPreview) {
    try { web = readWebProject(root); } catch { web = null; }
  }

  const websiteDir = join(root, "website");
  const hasPlainHtml = !web && existsSync(join(websiteDir, "index.html"));

  return {
    appType: "spa",
    plugins: [
      tailwindcss(),
      {
        name: "approved-page-entry",
        resolveId(id: string) { if (id === "virtual:ds-page") return "\0virtual:ds-page"; },
        load(id: string) {
          if (id === "\0virtual:ds-page" && web) return webPageModule(web);
        },
        transformIndexHtml(html: string) {
          if (!web) return html;
          return html.replaceAll("__WEB_TITLE__", escapeHtml(web.title)).replaceAll("__WEB_LOCALE__", escapeHtml(web.locale));
        },
      },
      {
        name: "plain-website-post-build",
        closeBundle() {
          if (!hasPlainHtml) return;
          const outDir = resolve(root, "dist");

          // Vite outputs to dist/website/ (preserving source folder).
          // Move everything from dist/website/ → dist/ root for Vercel.
          const websiteOut = join(outDir, "website");
          if (existsSync(websiteOut)) {
            for (const file of ["index.html", "listing.html", "app.js"]) {
              const src = join(websiteOut, file);
              if (existsSync(src)) renameSync(src, join(outDir, file));
            }
            rmSync(websiteOut, { recursive: true, force: true });
          }

          // Copy static assets (icons/images referenced in JS, not processed by Vite)
          const srcAssets = join(websiteDir, "assets");
          const destAssets = join(outDir, "assets");
          if (existsSync(srcAssets)) {
            cpSync(srcAssets, destAssets, { recursive: true });
          }

          // Copy non-module JS (Vite only bundles <script type="module">)
          for (const jsFile of ["app.js"]) {
            const src = join(websiteDir, jsFile);
            if (existsSync(src)) cpSync(src, join(outDir, jsFile));
          }
        },
      },
    ],
    resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
    build: {
      outDir: "dist",
      emptyOutDir: true,
      assetsDir: "assets",
      ...(hasPlainHtml
        ? {
            rollupOptions: {
              input: {
                index: join(websiteDir, "index.html"),
                listing: join(websiteDir, "listing.html"),
              },
            },
          }
        : {}),
    },
    server: { host: "127.0.0.1" },
    preview: { host: "127.0.0.1" },
  };
});
