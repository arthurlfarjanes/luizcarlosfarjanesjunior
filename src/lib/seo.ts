import { CONTACT, EDUCATION, SERVICES } from "@/data/portfolio";

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "https://luizcarlosfarjanesjunior.vercel.app";

export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");

export const SEO_CONFIG = {
  siteName: "Luiz Carlos Farjanes Junior — Infraestrutura e Suporte de TI",
  title:
    "Luiz Carlos Farjanes Junior | Analista de Suporte Técnico (N1/N2) & Infraestrutura de TI",
  shortTitle: "Luiz Carlos Farjanes Junior — Suporte N1/N2 & Infra de TI",
  description:
    "Analista de Suporte Técnico (N1/N2) e Infraestrutura de TI com +20 anos de experiência em redes, Windows Server, Active Directory, SAP, hardware e gestão técnica. Atendimento corporativo e setor público na Baixada Santista (São Vicente, Santos e região) e remoto para todo o Brasil.",
  ogImage: "/imagens/og-image.png",
  keywords: [
    "Luiz Carlos Farjanes Junior",
    "Analista de Suporte Técnico N1 N2",
    "Analista de Infraestrutura de TI",
    "Consultoria de TI Baixada Santista",
    "Suporte Técnico São Vicente SP",
    "Suporte de TI Santos SP",
    "Suporte Técnico Remoto Brasil",
    "Windows Server",
    "Active Directory",
    "Help Desk",
    "Service Desk",
    "Infraestrutura de Redes Corporativas",
    "Servidores Virtualizados",
    "Gestão Técnica de TI",
    "Suporte Corporativo e Setor Público",
    "SAP Apdata SQL",
    "Manutenção Preventiva e Corretiva Hardware",
  ],
};

export function buildStructuredData() {
  const personId = `${SITE_URL}/#person`;
  const serviceId = `${SITE_URL}/#service`;
  const websiteId = `${SITE_URL}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_URL,
        name: SEO_CONFIG.siteName,
        description: SEO_CONFIG.description,
        inLanguage: "pt-BR",
        publisher: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: "Luiz Carlos Farjanes Junior",
        url: SITE_URL,
        image: `${SITE_URL}/imagens/hero-foto.webp`,
        jobTitle: "Analista de Suporte Técnico (N1/N2) e Infraestrutura de TI",
        description: SEO_CONFIG.description,
        email: `mailto:${CONTACT.email}`,
        telephone: "+55-13-99172-9601",
        sameAs: [CONTACT.linkedinUrl],
        address: {
          "@type": "PostalAddress",
          addressLocality: "São Vicente",
          addressRegion: "SP",
          addressCountry: "BR",
        },
        alumniOf: EDUCATION.map((edu) => ({
          "@type": "EducationalOrganization",
          name: edu.institution,
        })),
        knowsAbout: [
          "Suporte Técnico N1/N2",
          "Help Desk e Service Desk",
          "Windows Server",
          "Active Directory",
          "Servidores Virtualizados",
          "Redes e Infraestrutura de TI",
          "Manutenção de Hardware Corporativo",
          "SAP",
          "Apdata",
          "SQL",
          "Gestão de Operações Técnicas",
          "TI no Setor Público",
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": serviceId,
        name: "Luiz Carlos Farjanes Junior — Consultoria e Suporte de TI",
        url: SITE_URL,
        image: `${SITE_URL}${SEO_CONFIG.ogImage}`,
        logo: `${SITE_URL}/imagens/logo_horizontal.webp`,
        description:
          "Consultoria em infraestrutura de TI, suporte técnico N1/N2 presencial e remoto, administração de Windows Server/Active Directory, redes e manutenção corporativa.",
        telephone: "+55-13-99172-9601",
        email: CONTACT.email,
        founder: { "@id": personId },
        address: {
          "@type": "PostalAddress",
          addressLocality: "São Vicente",
          addressRegion: "SP",
          addressCountry: "BR",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: -23.9631,
          longitude: -46.3919,
        },
        areaServed: [
          { "@type": "City", name: "São Vicente" },
          { "@type": "City", name: "Santos" },
          { "@type": "City", name: "Praia Grande" },
          { "@type": "City", name: "Guarujá" },
          { "@type": "City", name: "Cubatão" },
          { "@type": "AdministrativeArea", name: "Baixada Santista" },
          { "@type": "Country", name: "Brasil" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Serviços de Suporte e Infraestrutura de TI",
          itemListElement: SERVICES.map((srv) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: srv.title,
              description: srv.description,
            },
          })),
        },
      },
    ],
  };
}
