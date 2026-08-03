import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import fs from "fs";

// Automatically copy assets from brain directory to public directory
const brainDir = "C:/Users/Administrator/.gemini/antigravity-ide/brain/08f20f49-6a14-45a7-9a1a-1d67a236e02f";
const publicDir = path.resolve(import.meta.dirname, "public");
const imagesToCopy = {
  "media__1785730237300.png": "classroom.png",
  "media__1785730315662.jpg": "bright_students.jpg",
  "media__1785730440460.png": "awards.png",
  "media__1785730553376.png": "mentorship.png",
  "media__1785731151914.png": "logo.png"
};

if (fs.existsSync(brainDir)) {
  for (const [srcName, destName] of Object.entries(imagesToCopy)) {
    const srcPath = path.join(brainDir, srcName);
    const destPath = path.join(publicDir, destName);
    try {
      fs.copyFileSync(srcPath, destPath);
    } catch (err) {
      console.error(`Failed to copy image ${srcName}:`, err);
    }
  }
}

const isReplit = !!process.env.REPL_ID;
const port = Number(process.env.PORT || "3000");
const basePath = process.env.BASE_PATH || "/";

export default defineConfig({
  base: basePath,
  plugins: [
    react(),
    tailwindcss(),
    ...(isReplit
      ? [
          (await import("@replit/vite-plugin-runtime-error-modal")).default(),
          ...(process.env.NODE_ENV !== "production"
            ? [
                await import("@replit/vite-plugin-cartographer").then((m) =>
                  m.cartographer({
                    root: path.resolve(import.meta.dirname, ".."),
                  }),
                ),
                await import("@replit/vite-plugin-dev-banner").then((m) =>
                  m.devBanner(),
                ),
              ]
            : []),
        ]
      : []),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
      "@assets": path.resolve(import.meta.dirname, "..", "..", "attached_assets"),
    },
    dedupe: ["react", "react-dom"],
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist"),
    emptyOutDir: true,
  },
  server: {
    port,
    strictPort: true,
    host: "0.0.0.0",
    allowedHosts: true,
    fs: {
      strict: true,
    },
  },
  preview: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
  },
});
