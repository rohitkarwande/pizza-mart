import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import eslint from "vite-plugin-eslint";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), eslint()],
  server: {
    host: true, // This enables listening on all network interfaces
    port: 5173, // Default Vite port
    //6ef0-2401-4900-7c6d-fb0-38e5-7b95-e353-dda6.ngrok-free.app
  },
});
