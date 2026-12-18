import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    include: ["packages/ui/test/**/*.{test,spec}.{ts,tsx}"],
    globals: true,
    deps: {
      inline: ["@radix-ui/*", "clsx", "tailwind-merge", "class-variance-authority"],
    },
  },
  resolve: {
    alias: {
      "@conselhos/ui": path.resolve(__dirname, "packages/ui/src"),
    },
  },
});
