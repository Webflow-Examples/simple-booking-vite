import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { cloudflare } from "@cloudflare/vite-plugin";

// When running locally, the app is served on `/`; when running in Webflow Cloud, the app will
// be served on the configured Webflow Cloud mount path. Webflow Cloud will rewrite these
// constants at deploy time.

export default defineConfig({
  base: "/",
  define: {
    __WF_BASE_PATH__: '"/"',
    __WF_BASE_URL__: '"/"',
  },
  plugins: [react(), cloudflare()],
});
