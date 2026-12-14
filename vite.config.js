import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import svgr from "vite-plugin-svgr";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig(() => {
  return {
    plugins: [react(), svgr(), tailwindcss()],
    server: {
      port: 3000,
    },
    resolve: {
      alias: {
        // "@" points to the src folder
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            firebase: ["firebase/app", "firebase/auth", "firebase/firestore"],
            motion: ["framer-motion"],
            swiper: ["swiper"],
          },
        },
      },
    },
  };
});
