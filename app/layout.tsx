import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://mannachat.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Manna Chat — sua porção diária da Palavra",
  description:
    "Pergunte à Bíblia e receba respostas com versículos de verdade, um devocional por dia e orações para o que você está sentindo.",
  applicationName: "Manna Chat",
  appleWebApp: {
    capable: true,
    title: "Manna Chat",
    statusBarStyle: "default",
  },
  icons: {
    icon: "/icons/icon-192.png",
    apple: "/icons/apple-touch-icon.png",
  },
  openGraph: {
    title: "Manna Chat — sua porção diária da Palavra",
    description:
      "Pergunte à Bíblia, receba um devocional por dia e orações para o que você está sentindo. Entre na lista de espera.",
    url: siteUrl,
    siteName: "Manna Chat",
    locale: "pt_BR",
    type: "website",
    images: ["/icons/icon-512.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#7a4b2a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
