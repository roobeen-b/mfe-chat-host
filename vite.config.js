import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "host-app",
      remotes: {
        chat: {
          type: "module",
          name: "chat",
          entry: "http://localhost:3001/remoteEntry.js",
          shareScope: "default",
        },
      },
      shared: {
        react: {
          requiredVersion: "^19.1.1",
          singleton: true,
        },
        "react-dom": {
          requiredVersion: "^19.1.1",
          singleton: true,
        },
        "react-router": {
          requiredVersion: "^7.8.0",
          singleton: true,
        },
      },
    }),
  ],
  server: {
    port: 3000,
  },
});
