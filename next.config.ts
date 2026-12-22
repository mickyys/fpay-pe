import type { NextConfig } from "next";

// GITHUB_PAGES=true → exportación estática para GitHub Pages (sin rewrites/redirects).
const pages = process.env.GITHUB_PAGES === "true";
const basePath = pages ? (process.env.NEXT_PUBLIC_BASE_PATH ?? "") : "";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  ...(pages
    ? { output: "export", trailingSlash: true, basePath, images: { unoptimized: true } }
    : {
        cacheComponents: true,
        partialPrefetching: true,
        async rewrites() {
          return [{ source: "/v2/:path((?!pago).*)", destination: "/:path" }];
        },
        async redirects() {
          return [
            { source: "/comercios-sellers", destination: "/", permanent: true },
            { source: "/comercios-sellers/preguntas-frecuentes", destination: "/comercios/preguntas-frecuentes", permanent: true },
            { source: "/reclamos/formulario", destination: "/reclamos", permanent: true },
            { source: "/comercios/cuenta/login", destination: "https://fpay.pe/comercios/cuenta/login", permanent: false },
            { source: "/comercios/cuenta/forgot-password", destination: "https://fpay.pe/comercios/cuenta/forgot-password", permanent: false },
            { source: "/comercios/cuenta/initialForm", destination: "https://fpay.pe/comercios/cuenta/initialForm", permanent: false },
          ];
        },
      }),
};

export default nextConfig;
