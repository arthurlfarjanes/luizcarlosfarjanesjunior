import type { MetadataRoute } from "next";
import { SEO_CONFIG } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SEO_CONFIG.siteName,
    short_name: "Farjanes TI",
    description: SEO_CONFIG.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0B0F19",
    theme_color: "#0B0F19",
    lang: "pt-BR",
    icons: [
      {
        src: "/imagens/favicon.webp",
        sizes: "192x192",
        type: "image/webp",
      },
      {
        src: "/icon.png",
        sizes: "64x64",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
