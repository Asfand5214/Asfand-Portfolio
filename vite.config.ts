import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "./" keeps asset paths relative so the build works whether it is
// served from the domain root or a GitHub Pages project subpath
// (e.g. asfand5214.github.io/Asfand-Portfolio/).
export default defineConfig({
  base: "./",
  plugins: [react()],
});
