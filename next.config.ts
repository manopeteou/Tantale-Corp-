// Ce fichier configure Next.js pour l’application définie dans le blueprint.
// Il active Tailwind CSS avec le bundler Turbopack fourni par Next.js.
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
