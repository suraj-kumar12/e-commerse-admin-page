import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  // base: "/e-commerse-admin-page/",
  plugins: [react(), tailwindcss()],
    base: '/'   // 👈 ye rakho (IMPORTANT)

});
