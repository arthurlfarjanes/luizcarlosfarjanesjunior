import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Luiz Carlos Farjanes Junior | Analista de Suporte Técnico (N1/N2) & Infraestrutura de TI",
  description:
    "+20 anos garantindo estabilidade em redes, servidores, Active Directory e suporte corporativo para empresas privadas e setor público na Baixada Santista e remoto.",
  openGraph: {
    title: "Luiz Carlos Farjanes Junior — Infraestrutura e Suporte de TI",
    description:
      "Consultoria e suporte técnico N1/N2, Windows Server, Active Directory, redes e hardware corporativo.",
    locale: "pt_BR",
    type: "website",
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
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0B0F19] text-[#F8FAFC] antialiased selection:bg-[#06B6D4]/30">
        {children}
      </body>
    </html>
  );
}
