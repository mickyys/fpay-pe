import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return [
      { source: "/v2/:path((?!pago).*)", destination: "/:path" },
    ];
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
};

export default nextConfig;
