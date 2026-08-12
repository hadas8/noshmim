import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Served from https://hadas8.github.io/noshmim/ on GitHub Pages,
// so assets need the repo name as the base path. Local dev stays at "/".
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/noshmim/" : "/",
  plugins: [react()],
  server: { port: 5183, open: true },
}));
