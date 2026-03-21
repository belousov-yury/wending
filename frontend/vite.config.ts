import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // Allow importing the provided /assets images from the repo root.
    fs: {
      allow: [path.resolve(__dirname, "../..")],
    },
    proxy: {
      // Proxy requests starting with '/api'
      '/api': {
        target: 'http://localhost:3001', // The address of your backend server
        changeOrigin: true, // Needed for virtual hosted sites
      },
    }
  },
  
});

