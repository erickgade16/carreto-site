import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import paginasHtml from "./paginas-html.js";

export default defineConfig({
  plugins: [react(), paginasHtml()],
});
