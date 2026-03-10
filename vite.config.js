import { defineConfig } from "vite";

export default defineConfig({
  server: {
    proxy: {
      "/usuarios": "http://localhost:3000",
      "/tarefas": "http://localhost:3000",
    },
  },
});
