import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://mannachat.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Manna Chat — leia, entenda e viva a Bíblia em 5 minutos por dia",
  description:
    "Para quem ama a Deus mas não consegue manter a leitura da Bíblia: um devocional curto por dia, explicação simples e respostas na hora quando você não entende ou quando a vida aperta.",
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
    title: "Você ama a Deus. Só não consegue ler a Bíblia todo dia?",
    description:
      "Comece 2027 na Palavra com 5 minutos por dia. Os 100 primeiros da lista garantem preço de fundador.",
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
