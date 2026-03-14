import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    // Use explicit find/replacement alias entries which are more reliable for Vite
    alias: [
  { find: '@', replacement: path.resolve(__dirname, './src') },
  // Images are now in `src/assets` (fixed typo); map `@/assets` to it
  { find: '@/assets', replacement: path.resolve(__dirname, './src/assets') },
    ],
  },
}));
