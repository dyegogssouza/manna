import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Manna Chat — Bíblia e Devocional",
    short_name: "Manna Chat",
    description: "Sua porção diária da Palavra — e alguém para conversar sobre ela.",
    start_url: "/",
    display: "standalone",
    background_color: "#fbf6ee",
    theme_color: "#7a4b2a",
    lang: "pt-BR",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
