import { defineConfig } from "vite";

export default defineConfig({
  server: {
    host: true,
    port: 5173,
    proxy: {
      "/usuarios": "http://localhost:3000",
      "/tarefas": "http://localhost:3000",
    },
  },
});
