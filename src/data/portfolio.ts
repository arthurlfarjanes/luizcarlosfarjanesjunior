export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  icon: "headset" | "server" | "network" | "hardware" | "database";
  spanClass: string;
  code: string;
}

export interface ExperienceItem {
  period: string;
  company: string;
  role: string;
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  credentialCode: string;
  degree: string;
  institution: string;
  period: string;
  extra?: string;
  level: string;
}

export const CONTACT = {
  whatsappRaw: "5513991729601",
  whatsappDisplay: "(13) 99172-9601",
  whatsappUrl:
    "https://wa.me/5513991729601?text=Ol%C3%A1%20Luiz%20Carlos%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20suporte%20ou%20infraestrutura%20de%20TI.",
  email: "luizcarlosfarjanes@gmail.com",
  linkedinDisplay: "linkedin.com/in/luizcarlosfarjanesjunior",
  linkedinUrl: "https://linkedin.com/in/luizcarlosfarjanesjunior",
  resumeUrl: "/docs/V1_Curriculo_Luiz_Carlos_Farjanes_Junior.pdf",
  location: "São Vicente, SP (presencial na região e remoto para todo o Brasil)",
};

export const AUTHORITY_METRICS = [
  {
    id: "years-it",
    target: 20,
    prefix: "+",
    suffix: " anos",
    label: "em TI",
    detail: "Atuação contínua desde 2002 em ambientes críticos",
  },
  {
    id: "years-mgmt",
    target: 8,
    prefix: "",
    suffix: " anos",
    label: "em gestão técnica",
    detail: "Liderança de operações, fluxos e qualidade técnica",
  },
  {
    id: "sectors",
    target: 2,
    prefix: "",
    suffix: " setores",
    label: "Setor Corporativo e Público",
    detail: "Empresas privadas, consultorias e órgãos municipais",
  },
  {
    id: "coverage",
    target: 100,
    prefix: "",
    suffix: "%",
    displayOverride: "Híbrido",
    label: "Suporte Presencial e Remoto",
    detail: "Baixada Santista presencial e remoto para todo o Brasil",
  },
];

export const ENVIRONMENTS = [
  "Dell",
  "Sonda I.T.",
  "Câmara Municipal de São Vicente",
  "Assistec",
  "DMI Solutions",
];

export const SERVICES: ServiceItem[] = [
  {
    id: "suporte",
    code: "SRV-01",
    title: "Suporte Técnico N1/N2",
    description:
      "Atendimento presencial e remoto com foco em SLA, Help Desk e Service Desk, diagnóstico ágil e resolução definitiva de incidentes corporativos.",
    tags: ["N1/N2", "Help Desk", "Service Desk", "SLA"],
    icon: "headset",
    spanClass: "lg:col-span-3",
  },
  {
    id: "servidores",
    code: "SRV-02",
    title: "Servidores e AD",
    description:
      "Administração de Windows Server e Active Directory, gestão de acessos, políticas de segurança e monitoramento contínuo de servidores virtualizados.",
    tags: ["AD", "Windows Server", "Virtualização", "Acessos"],
    icon: "server",
    spanClass: "lg:col-span-3",
  },
  {
    id: "redes",
    code: "SRV-03",
    title: "Redes e Infraestrutura",
    description:
      "Instalação, configuração e manutenção de redes corporativas, ativos de conectividade e estabilidade de links e equipamentos.",
    tags: ["TCP/IP", "Redes", "Infraestrutura", "Ativos"],
    icon: "network",
    spanClass: "lg:col-span-2",
  },
  {
    id: "hardware",
    code: "SRV-04",
    title: "Hardware e Dispositivos",
    description:
      "Manutenção preventiva e corretiva de desktops, notebooks, thin clients e dispositivos móveis para reduzir paradas operacionais.",
    tags: ["PCs", "Notebooks", "Thin Clients", "Móveis"],
    icon: "hardware",
    spanClass: "lg:col-span-2",
  },
  {
    id: "sistemas",
    code: "SRV-05",
    title: "Sistemas e Dados",
    description:
      "Gestão de acessos SAP e Apdata, implantação e suporte a sistemas de gestão de processos e consultas SQL básicas.",
    tags: ["SAP", "Apdata", "SQL", "Processos"],
    icon: "database",
    spanClass: "lg:col-span-2",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: "2019–2025",
    company: "Assistec Informática",
    role: "Analista de Suporte",
    summary:
      "Suporte técnico presencial e remoto, rotinas de manutenção preventiva e corretiva e sustentação completa de infraestrutura de rede.",
    highlights: ["Presencial/Remoto", "Preventiva/Corretiva", "Infra de Rede"],
  },
  {
    period: "2018–2019",
    company: "RDM Sistemas",
    role: "Analista de Suporte",
    summary:
      "Atuação dedicada ao software de gestão de processos na Câmara Municipal de São Vicente, assegurando continuidade operacional no setor público.",
    highlights: ["Setor Público", "Gestão de Processos", "Câmara Municipal"],
  },
  {
    period: "2017–2018",
    company: "DMI Solutions ME",
    role: "Analista de Suporte",
    summary:
      "Monitoramento de servidores virtualizados, administração de Windows Server e Active Directory, gestão de acessos SAP e Apdata e suporte com SQL.",
    highlights: ["Windows Server/AD", "Virtualização", "SAP / Apdata", "SQL"],
  },
  {
    period: "2016–2017 & 2012",
    company: "Dell Computadores (2016–2017) & Sonda I.T. (2012)",
    role: "Analista de Suporte",
    summary:
      "Atendimento corporativo especializado em hardware e software, diagnóstico avançado de notebooks, estações de trabalho e dispositivos móveis.",
    highlights: ["Hardware & Software", "Notebooks", "Dispositivos Móveis"],
  },
  {
    period: "2004–2012",
    company: "Vicentini Informática",
    role: "Encarregado Técnico",
    summary:
      "8 anos liderando operações de assistência técnica, padronização de fluxos de bancada, controle de qualidade e relacionamento com clientes.",
    highlights: ["Gestão Técnica", "8 Anos de Liderança", "Qualidade"],
  },
  {
    period: "2002",
    company: "M.M. Santos Informática",
    role: "Técnico em Manutenção de Microcomputadores",
    summary:
      "Início da trajetória profissional com montagem, diagnóstico de falhas e manutenção corretiva de microcomputadores e periféricos.",
    highlights: ["Hardware", "Diagnóstico", "Base Técnica"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "unimonte",
    credentialCode: "CRED-ADS-2010",
    level: "Ensino Superior",
    degree: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    institution: "UNIMONTE",
    period: "2008–2010",
  },
  {
    id: "centro-federal",
    credentialCode: "CRED-DSC-2002",
    level: "Formação Técnica",
    degree: "Técnico em Desenvolvimento de Sistemas Comerciais",
    institution: "Centro Federal",
    period: "2001–2002",
  },
  {
    id: "fortec",
    credentialCode: "CRED-IND-1997",
    level: "Formação Técnica",
    degree: "Técnico em Informática Industrial",
    institution: "FORTEC",
    period: "1995–1997",
    extra: "Inglês Técnico Básico",
  },
];
