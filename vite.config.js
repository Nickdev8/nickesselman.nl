import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(() => {
  const env = loadEnv("ntfy", process.cwd(), "NTFY_");
  const token = process.env.NTFY_TOKEN || env.NTFY_TOKEN;
  return {
    plugins: [react(), tailwindcss()],
    server: {
      proxy: {
        "/api/cv-download": {
          target: "https://ntfy.nickesselman.nl",
          headers: token ? { Authorization: `Bearer ${token}` } : {},
          changeOrigin: true,
          rewrite: () => "/nickesselman-nickcvdownload",
        },
      },
    },
  };
});
