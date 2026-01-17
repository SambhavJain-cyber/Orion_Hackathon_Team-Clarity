import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const repositoryName = "Orion_Hackathon_Team-Clarity";
const isProduction = process.env.NODE_ENV === "production";
const base = isProduction ? `/${repositoryName}/` : "/";

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    proxy: {
      "/api": "http://localhost:3001"
    }
  }
});
