import type { Metadata, Viewport } from "next";
import { buildStructuredData, SEO_CONFIG, SITE_URL } from "@/lib/seo";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#0B0F19",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SEO_CONFIG.title,
    template: "%s | Luiz Carlos Farjanes Junior",
  },
  description: SEO_CONFIG.description,
  keywords: SEO_CONFIG.keywords,
  authors: [{ name: "Luiz Carlos Farjanes Junior", url: SITE_URL }],
  creator: "Luiz Carlos Farjanes Junior",
  publisher: "Luiz Carlos Farjanes Junior",
  category: "Technology",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: SEO_CONFIG.siteName,
    title: SEO_CONFIG.title,
    description: SEO_CONFIG.description,
    images: [
      {
        url: SEO_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: "Luiz Carlos Farjanes Junior — Analista de Suporte Técnico (N1/N2) e Infraestrutura de TI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_CONFIG.shortTitle,
    description: SEO_CONFIG.description,
    images: [SEO_CONFIG.ogImage],
  },
  icons: {
    icon: [
      { url: "/imagens/favicon.webp", type: "image/webp", sizes: "192x192" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildStructuredData();

  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#0B0F19] text-[#F8FAFC] antialiased selection:bg-[#06B6D4]/30">
        {children}
      </body>
    </html>
  );
}
