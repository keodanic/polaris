/**
 * ============================================================================
 *  FONTE ÚNICA DE DADOS DO CLIENTE — Site-modelo Shift Tab
 *  Para clonar para outra empresa de climatização, edite apenas este arquivo
 *  e troque as 6 fotos em /public/images/<cliente>/.
 * ============================================================================
 */

/* ------------------------------------------------------------------ */
/* Tipos                                                               */
/* ------------------------------------------------------------------ */

export type IconName =
  | "wind"
  | "thermometer"
  | "shield-check"
  | "file-check"
  | "building"
  | "wrench"
  | "ruler"
  | "map-pin";

export type ServiceId = "instalacao" | "manutencao" | "pmoc" | "vrf";
export type LocalId = "residencia" | "clinica" | "escritorio" | "obra";
export type QuantidadeId = "1" | "2-3" | "4-8" | "9+";
export type ProjectCategory = "residencial" | "clinica" | "vrf" | "infraestrutura";
export type Surface = "light" | "ice" | "dark";

export interface Photo {
  src: string;
  alt: string;
}

export interface Metric {
  value: string;
  label: string;
}

export interface Service {
  id: ServiceId;
  code: string;
  icon: IconName;
  title: string;
  shortTitle: string;
  summary: string;
  bullets: readonly [string, string, string];
  /** Página /servicos */
  detail: {
    eyebrow: string;
    title: string;
    titleHighlight: string;
    paragraphs: readonly string[];
    deliverablesTitle: string;
    deliverables: readonly string[];
    specs: readonly string[];
    surface: Surface;
    photo: Photo;
  };
}

export interface Project {
  id: string;
  category: ProjectCategory;
  tag: string;
  title: string;
  photo: Photo;
  compactSpec: string;
  sheet: { area: string; sistema: string; local: string };
  challenge: string;
  solution: string;
  /** Tipo de obra usado na mensagem do WhatsApp */
  whatsappLabel: string;
}

export interface Option<T extends string> {
  id: T;
  label: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface Commitment {
  icon: IconName;
  title: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
}

/* ------------------------------------------------------------------ */
/* Dados                                                               */
/* ------------------------------------------------------------------ */

const IMG = "/images/polaris";

export const client = {
  brand: {
    name: "Polaris",
    suffix: "Climatização",
    fullName: "Polaris Climatização",
    tagline: "Engenharia & Conforto Térmico",
    summary:
      "Engenharia de climatização para residências de alto padrão, clínicas, escritórios e obras. Instalação limpa, sistemas VRF e contratos PMOC com ART em Ribeirão Preto e região.",
  },

  location: {
    city: "Ribeirão Preto",
    state: "SP",
    cityState: "Ribeirão Preto – SP",
    region: "Ribeirão Preto – SP e Região",
    coverage: [
      "Ribeirão Preto",
      "Bonfim Paulista",
      "Jardinópolis",
      "Sertãozinho",
      "Cravinhos",
      "Condomínios fechados da Zona Sul",
    ],
  },

  address: {
    street: "Av. Prof. João Fiúsa, 1840 — Sala 402",
    district: "Jardim Botânico",
    cityState: "Ribeirão Preto – SP",
    zip: "14021-615",
    short: "Av. Prof. João Fiúsa, 1840 — Ribeirão Preto – SP",
  },

  hours: {
    weekdays: { label: "Segunda a Sexta", value: "08h00 às 18h00" },
    saturday: { label: "Sábado", value: "08h00 às 12h00" },
    compact: "Seg–Sex 08h–18h | Sáb 08h–12h",
  },

  contact: {
    whatsappNumber: "5516999999999",
    phoneDisplay: "(16) 99999-9999",
    whatsappDefaultMessage:
      "Olá, Polaris Climatização! Vim pelo site e gostaria de solicitar um orçamento.",
    email: "engenharia@polarisclimatizacao.com.br",
    instagramHandle: "@polarisclimatizacao",
    instagramUrl: "https://www.instagram.com/polarisclimatizacao/",
  },

  seo: {
    siteUrl: "https://polarisclimatizacao.com.br",
    title: "Polaris Climatização | Engenharia Térmica, VRF e PMOC em Ribeirão Preto",
    description:
      "Instalação limpa de alto padrão, sistemas VRF, infraestrutura para obras e contratos PMOC com ART em Ribeirão Preto e região. Solicite orçamento em 30 segundos.",
    /** Capa do link no WhatsApp (gerada por `npm run og` → src/app/opengraph-image.jpg). */
    og: {
      photo: `${IMG}/hero-climatizacao.jpg`,
      titleTop: "Polaris",
      titleBottom: "Climatização",
      kicker: "Engenharia & Conforto Térmico",
      services: "Split Inverter, VRF, PMOC com ART e Obras",
      specLines: ["PMOC + ART • LEI 13.589/18 • +1.800 EQUIPAMENTOS", "RIBEIRÃO PRETO – SP E REGIÃO • (16) 99999-9999"],
      plateLabel: "Projeto residencial",
      plateTitle: "Climatização embutida no forro",
      alt: "Polaris Climatização — Engenharia & Conforto Térmico em Ribeirão Preto – SP",
    },
    pages: {
      servicos: {
        title: "Serviços",
        description:
          "Instalação Split, Inverter, Cassete e Piso-Teto, manutenção e higienização técnica, contratos PMOC com ART e sistemas VRF em Ribeirão Preto.",
      },
      projetos: {
        title: "Projetos",
        description:
          "Portfólio de obras de climatização: residências de alto padrão, clínicas com PMOC, sistemas VRF corporativos e infraestrutura em obra.",
      },
      sobre: {
        title: "Sobre",
        description:
          "Engenharia térmica sem improvisos: equipe própria credenciada, instalação limpa, garantia preservada e conformidade PMOC + ART.",
      },
      contato: {
        title: "Contato",
        description:
          "Fale com a equipe técnica da Polaris Climatização: orçamento pelo WhatsApp, endereço em Ribeirão Preto e cobertura regional.",
      },
    },
  },

  nav: [
    { label: "Início", href: "/" },
    { label: "Serviços", href: "/servicos" },
    { label: "Projetos", href: "/projetos" },
    { label: "Sobre", href: "/sobre" },
    { label: "Contato", href: "/contato" },
  ] satisfies readonly NavItem[],

  topBar: {
    left: "Engenharia térmica • Split Inverter, VRF & PMOC (Lei 13.589/18)",
    right: "Ribeirão Preto – SP e Região • (16) 99999-9999",
    mobile: "Ribeirão Preto – SP • (16) 99999-9999",
  },

  cta: {
    header: "Orçamento WhatsApp",
    heroPrimary: "Solicitar orçamento no WhatsApp",
    heroSecondary: "Simular em 30 segundos",
    serviceDetail: "Solicitar orçamento deste serviço",
    similarProject: "Quero um projeto semelhante",
    builderSubmit: "Enviar orçamento no WhatsApp",
  },

  photos: {
    hero: {
      src: `${IMG}/hero-climatizacao.jpg`,
      alt: "Ambiente de alto padrão com ar-condicionado embutido no forro de gesso e iluminação indireta",
    },
    team: {
      src: `${IMG}/equipe-tecnica.jpg`,
      alt: "Técnico uniformizado da Polaris utilizando manifold digital durante instalação",
    },
  } satisfies Record<string, Photo>,

  home: {
    hero: {
      eyebrow: "Engenharia & Conforto Térmico • Ribeirão Preto – SP",
      title: "Climatização de precisão para obras, residências e",
      titleHighlight: "ambientes corporativos",
      subtitle:
        "Instalação limpa dentro das normas do fabricante, projetos VRF e contratos PMOC com ART. Execução rigorosa sem sujeira, sem improvisos e com garantia integral.",
      plateLabel: "Instalação limpa • Vácuo digital • ART PMOC",
      plateTitle: "Padrão de Engenharia em Cada Obra",
    },
    services: {
      eyebrow: "Frentes de atuação",
      title: "Quatro frentes de engenharia,",
      titleHighlight: "um só padrão",
      link: "Ver todos os serviços",
      cardLink: "Detalhes técnicos",
    },
    projects: {
      eyebrow: "Portfólio executado",
      title: "Obras entregues com",
      titleHighlight: "acabamento impecável",
      link: "Ver portfólio completo",
    },
    simulator: {
      eyebrow: "Orçamento em 30 segundos",
      title: "Configure seu pedido e receba",
      titleHighlight: "atendimento técnico",
      titleEnd: "direto",
      badges: ["BTU/h", "VRF", "PMOC", "ART"],
      guarantees: [
        "Sem robôs genéricos: quem responde é a equipe técnica",
        "Análise de carga térmica e infraestrutura",
        "Retorno rápido em horário comercial",
      ],
    },
    differentials: {
      eyebrow: "Diferenciais técnicos",
      title: "O cuidado de obra que você",
      titleHighlight: "não vê nos concorrentes",
      items: [
        {
          icon: "shield-check",
          title: "Proteção de pisos e móveis durante a obra",
          description: "Lonas, coletor de pó na furação e limpeza final. O ambiente é devolvido como foi encontrado.",
        },
        {
          icon: "thermometer",
          title: "Ferramental calibrado com vacuômetro digital",
          description: "Vácuo medido em mícrons, nitrogênio para estanqueidade e manifold digital em cada start-up.",
        },
        {
          icon: "wrench",
          title: "Conformidade total para manter a garantia do fabricante",
          description: "Distâncias, linha de cobre e procedimentos seguem o manual técnico de cada marca.",
        },
        {
          icon: "file-check",
          title: "Emissão de ART e Nota Fiscal",
          description: "Toda execução é documentada, com responsabilidade técnica e nota fiscal do serviço.",
        },
      ] satisfies readonly Commitment[],
    },
    brands: { label: "Multimarcas atendidas" },
    faq: {
      eyebrow: "Dúvidas frequentes",
      title: "Respostas diretas,",
      titleHighlight: "sem letras miúdas",
    },
  },

  metrics: [
    { value: "+12 anos", label: "De mercado em engenharia térmica" },
    { value: "+1.800", label: "Equipamentos instalados e comissionados" },
    { value: "PMOC + ART", label: "Laudos e contratos conforme Lei 13.589/18" },
    { value: "Garantia & NF", label: "Execução documentada e nota fiscal" },
  ] satisfies readonly Metric[],

  services: [
    {
      id: "instalacao",
      code: "01",
      icon: "wind",
      title: "Instalação Residencial & Comercial",
      shortTitle: "Split & Inverter",
      summary:
        "Split, Inverter, Cassete e Piso-Teto executados dentro das normas do fabricante, com preservação total da garantia.",
      bullets: ["Linha de cobre virgem", "Vácuo com vacuômetro digital", "Teste de estanqueidade com nitrogênio"],
      detail: {
        eyebrow: "Instalação técnica",
        title: "Instalação Split, Inverter, Cassete e",
        titleHighlight: "Piso-Teto",
        paragraphs: [
          "Cada instalação segue um protocolo técnico fechado: tubulação de cobre virgem dimensionada pelo fabricante, isolamento individual das linhas de sucção e líquido e pressurização com nitrogênio para garantir estanqueidade antes da carga de gás.",
          "O vácuo é medido com vacuômetro digital em mícrons e o equipamento só é liberado após o teste de rendimento, com medição de temperatura de insuflamento, corrente e pressões de trabalho.",
        ],
        deliverablesTitle: "Entregáveis",
        deliverables: [
          "Linha de cobre virgem com isolamento individual",
          "Pressurização com nitrogênio e teste de estanqueidade",
          "Vácuo digital registrado em mícrons",
          "Teste de rendimento e relatório de start-up",
          "Acabamento com canaleta ou embutido, sem sujeira",
        ],
        specs: ["9.000 a 60.000 BTU/h", "Hi-Wall • Cassete • Piso-Teto"],
        surface: "light",
        photo: {
          src: `${IMG}/projeto-residencial.jpg`,
          alt: "Split inverter instalado e alinhado à marcenaria em sala de alto padrão",
        },
      },
    },
    {
      id: "manutencao",
      code: "02",
      icon: "thermometer",
      title: "Manutenção Preventiva, Corretiva & Higienização",
      shortTitle: "Manutenção Preventiva",
      summary:
        "Limpeza profunda de evaporadoras e condensadoras, eliminação de fungos e bactérias, checagem de carga térmica e redução do consumo de energia.",
      bullets: ["Higienização de serpentina e turbina", "Checagem de pressão e corrente", "Redução do consumo elétrico"],
      detail: {
        eyebrow: "Manutenção técnica",
        title: "Manutenção Preventiva e",
        titleHighlight: "Higienização Técnica",
        paragraphs: [
          "Manutenção não é só lavar filtro. Nosso checklist cobre a serpentina, a bandeja de dreno, a turbina e os filtros, com produtos bactericidas próprios para trocadores de calor.",
          "Na mesma visita verificamos a parte elétrica, o aperto de bornes, a pressão de gás e a corrente de trabalho, identificando falhas antes que virem conserto caro.",
        ],
        deliverablesTitle: "Checklist da visita",
        deliverables: [
          "Limpeza química da serpentina evaporadora",
          "Desobstrução e higienização da bandeja de dreno",
          "Limpeza da turbina e dos filtros",
          "Verificação elétrica e aperto de conexões",
          "Medição de pressão de gás e corrente de trabalho",
        ],
        specs: ["Preventiva • Corretiva", "Relatório por equipamento"],
        surface: "ice",
        photo: {
          src: `${IMG}/equipe-tecnica.jpg`,
          alt: "Técnico realizando medição com manifold digital durante manutenção",
        },
      },
    },
    {
      id: "pmoc",
      code: "03",
      icon: "file-check",
      title: "Contratos PMOC com ART (Lei 13.589/18)",
      shortTitle: "Contratos PMOC (ART)",
      summary:
        "Plano de Manutenção, Operação e Controle para clínicas, escritórios, comércios e galpões, com ART, laudos periódicos e conformidade junto à Vigilância Sanitária.",
      bullets: ["Emissão de ART", "Laudos periódicos", "Conformidade com a Vigilância Sanitária"],
      detail: {
        eyebrow: "Conformidade legal",
        title: "Contratos PMOC com ART",
        titleHighlight: "(Lei 13.589/18)",
        paragraphs: [
          "A Lei 13.589/18 torna obrigatório o PMOC para todo ambiente climatizado de uso público e coletivo: clínicas, consultórios, escritórios, lojas, escolas e galpões. A ausência do plano gera autuação da Vigilância Sanitária.",
          "Elaboramos o plano com engenheiro responsável e ART, definimos o cronograma mensal ou trimestral por equipamento e mantemos a pasta técnica física e digital sempre pronta para fiscalização.",
        ],
        deliverablesTitle: "O contrato inclui",
        deliverables: [
          "Levantamento e cadastro de todos os equipamentos",
          "Plano PMOC com ART de engenheiro responsável",
          "Cronograma mensal ou trimestral de manutenção",
          "Pasta técnica física e digital atualizada",
          "Respaldo documental perante a Vigilância Sanitária",
        ],
        specs: ["Lei 13.589/18", "ART • Laudos periódicos"],
        surface: "dark",
        photo: {
          src: `${IMG}/projeto-clinica.jpg`,
          alt: "Clínica com ar-condicionado cassete embutido no forro, atendida por contrato PMOC",
        },
      },
    },
    {
      id: "vrf",
      code: "04",
      icon: "building",
      title: "Sistemas VRF & Infraestrutura para Obras",
      shortTitle: "Sistemas VRF",
      summary:
        "Dimensionamento térmico, compatibilização com projetos de arquitetura e infraestrutura embutida em obras residenciais de alto padrão e corporativas.",
      bullets: ["Cálculo de carga térmica", "Compatibilização com arquitetura", "Infraestrutura embutida"],
      detail: {
        eyebrow: "Projetos e obras",
        title: "Sistemas VRF e",
        titleHighlight: "Infraestrutura para Obras",
        paragraphs: [
          "Atuamos junto a arquitetos e engenheiros civis desde a fase de alvenaria e forro: cálculo de carga térmica, definição do sistema e compatibilização das rotas de tubulação, dreno e elétrica com o projeto.",
          "A infraestrutura fica embutida antes do gesso e da pintura, e retornamos na fase final para a instalação das evaporadoras, comissionamento e start-up do sistema.",
        ],
        deliverablesTitle: "Etapas atendidas",
        deliverables: [
          "Cálculo de carga térmica por ambiente",
          "Compatibilização com projeto de arquitetura e forro",
          "Passagem de cobre, dreno e elétrica embutidos",
          "Instalação de condensadoras sobre base antivibração",
          "Comissionamento e start-up final do sistema",
        ],
        specs: ["VRF até 60 HP", "Obra residencial e corporativa"],
        surface: "light",
        photo: {
          src: `${IMG}/projeto-infraestrutura-obra.jpg`,
          alt: "Infraestrutura de cobre isolado e dreno embutidos em obra",
        },
      },
    },
  ] satisfies readonly Service[],

  projects: [
    {
      id: "residencia-ipe-branco",
      category: "residencial",
      tag: "Residencial alto padrão",
      title: "Residência Condomínio Ipê Branco",
      photo: {
        src: `${IMG}/projeto-residencial.jpg`,
        alt: "Sala de estar de alto padrão com split inverter integrado à marcenaria",
      },
      compactSpec: "320 m² • 5x Inverter",
      sheet: { area: "320 m²", sistema: "5x Split Inverter", local: "Ribeirão Preto – SP" },
      challenge:
        "Climatizar cinco ambientes sem interferir no projeto luminotécnico e na marcenaria assinada pelo arquiteto.",
      solution:
        "Infraestrutura embutida durante a obra, evaporadoras alinhadas aos eixos da marcenaria e condensadoras concentradas em área técnica oculta.",
      whatsappLabel: "residência de alto padrão",
    },
    {
      id: "clinica-jardim-botanico",
      category: "clinica",
      tag: "Clínica • PMOC",
      title: "Clínica Integrada Jardim Botânico",
      photo: {
        src: `${IMG}/projeto-clinica.jpg`,
        alt: "Recepção de clínica moderna com ar-condicionado cassete embutido no forro",
      },
      compactSpec: "14 TR • Cassete + ART",
      sheet: { area: "14 TR", sistema: "Cassete 4 vias + PMOC", local: "Jardim Botânico" },
      challenge:
        "Garantir conforto silencioso, renovação de ar e conformidade PMOC para recepção e oito consultórios.",
      solution:
        "Cassetes de 4 vias embutidos no forro, plano PMOC com ART e cronograma mensal de manutenção com pasta técnica para a Vigilância Sanitária.",
      whatsappLabel: "clínica com PMOC",
    },
    {
      id: "sede-av-fiusa",
      category: "vrf",
      tag: "Corporativo • VRF",
      title: "Sede Corporativa Av. Fiúsa",
      photo: {
        src: `${IMG}/projeto-vrf-corporativo.jpg`,
        alt: "Condensadoras VRF alinhadas sobre base antivibração com tubulação isolada",
      },
      compactSpec: "28 HP • Sistema VRF",
      sheet: { area: "680 m²", sistema: "VRF 28 HP", local: "Av. Prof. João Fiúsa" },
      challenge:
        "Atender três pavimentos com controle individual por sala e consumo energético reduzido.",
      solution:
        "Sistema VRF de 28 HP com 22 evaporadoras, controle centralizado e condensadoras organizadas em área técnica com acesso para manutenção.",
      whatsappLabel: "sistema VRF corporativo",
    },
    {
      id: "infra-bonfim-paulista",
      category: "infraestrutura",
      tag: "Infraestrutura em obra",
      title: "Pré-Instalação & Infraestrutura em Obra",
      photo: {
        src: `${IMG}/projeto-infraestrutura-obra.jpg`,
        alt: "Tubulação de cobre isolada com espuma elastomérica e caixa de passagem embutida em obra",
      },
      compactSpec: "Obra limpa • Cobre isolado",
      sheet: { area: "450 m²", sistema: "8 pontos pré-instalados", local: "Bonfim Paulista" },
      challenge:
        "Deixar a residência pronta para climatização sem quebrar gesso ou pintura na fase de acabamento.",
      solution:
        "Cobre isolado com espuma elastomérica, caixas de passagem embutidas e dreno nivelado, tudo testado com nitrogênio antes do fechamento das paredes.",
      whatsappLabel: "infraestrutura em obra",
    },
  ] satisfies readonly Project[],

  projectFilters: [
    { id: "todos", label: "Todos" },
    { id: "residencial", label: "Residencial alto padrão" },
    { id: "clinica", label: "Clínicas & PMOC" },
    { id: "vrf", label: "VRF & Corporativo" },
    { id: "infraestrutura", label: "Infraestrutura em obra" },
  ] satisfies readonly Option<ProjectCategory | "todos">[],

  builder: {
    stepLocal: "Tipo de local",
    stepServico: "Serviço desejado",
    stepQuantidade: "Quantidade de equipamentos",
    optionalTitle: "Dados opcionais",
    namePlaceholder: "Seu nome",
    cityPlaceholder: "Bairro / Cidade (ex: Ribeirão Preto)",
    previewLabel: "Prévia da mensagem",
    incompleteHint: "Dica: complete os 3 passos para um orçamento mais preciso.",
    toBeDefined: "a definir",
    nameLabel: "Nome",
    cityLabel: "Bairro / Cidade",
    locais: [
      { id: "residencia", label: "Residência" },
      { id: "clinica", label: "Clínica / Consultório" },
      { id: "escritorio", label: "Escritório / Comércio" },
      { id: "obra", label: "Obra / Galpão" },
    ] satisfies readonly Option<LocalId>[],
    servicos: [
      { id: "instalacao", label: "Instalação de Ar-Condicionado" },
      { id: "manutencao", label: "Manutenção / Higienização" },
      { id: "pmoc", label: "Contrato PMOC (ART)" },
      { id: "vrf", label: "Projeto VRF / Infraestrutura" },
    ] satisfies readonly Option<ServiceId>[],
    quantidades: [
      { id: "1", label: "1 aparelho" },
      { id: "2-3", label: "2 a 3 aparelhos" },
      { id: "4-8", label: "4 a 8 aparelhos" },
      { id: "9+", label: "9+ / Projeto completo" },
    ] satisfies readonly Option<QuantidadeId>[],
    messageGreeting: "Olá, Polaris Climatização! Gostaria de um orçamento.",
    messageFooter: "Enviado pelo site.",
  },

  brands: ["Daikin", "Fujitsu", "LG", "Midea", "Gree", "Carrier"],

  faq: [
    {
      q: "A instalação mantém a garantia do fabricante?",
      a: "Sim. Seguimos integralmente o manual técnico de cada marca: linha de cobre virgem na bitola correta, pressurização com nitrogênio, vácuo digital e distâncias mínimas. A instalação é registrada com nota fiscal, o que preserva a garantia de fábrica.",
    },
    {
      q: "Minha clínica ou empresa é obrigada a ter PMOC?",
      a: "Se o ambiente climatizado é de uso público ou coletivo, sim. A Lei 13.589/18 exige o PMOC com responsável técnico para clínicas, consultórios, escritórios, lojas, academias e galpões. Elaboramos o plano com ART e executamos o cronograma de manutenção.",
    },
    {
      q: "Vocês fazem a infraestrutura antes do gesso e da pintura?",
      a: "Sim, e é o momento ideal. Passamos cobre, dreno e elétrica embutidos durante a obra, compatibilizados com o projeto do arquiteto, e testamos com nitrogênio antes do fechamento. Na fase final voltamos para instalar os equipamentos.",
    },
    {
      q: "Quais cidades da região vocês atendem?",
      a: "Atendemos Ribeirão Preto, Bonfim Paulista, Jardinópolis, Sertãozinho, Cravinhos e os condomínios fechados da Zona Sul. Para projetos VRF e contratos PMOC, avaliamos outras cidades da região sob consulta.",
    },
    {
      q: "Como funciona o orçamento para obras com vários aparelhos?",
      a: "Recebemos a planta ou fotos pelo WhatsApp, fazemos o cálculo de carga térmica por ambiente e, se necessário, uma visita técnica sem custo na região. O orçamento é entregue detalhado por etapa: infraestrutura, equipamentos e instalação.",
    },
  ] satisfies readonly FaqItem[],

  pages: {
    servicos: {
      breadcrumb: "Serviços",
      title: "Soluções completas em",
      titleHighlight: "climatização e engenharia",
      intro:
        "Quatro frentes técnicas com protocolo documentado, equipe própria e responsabilidade técnica. Escolha o serviço e receba o orçamento já direcionado.",
    },
    projetos: {
      breadcrumb: "Projetos",
      title: "Obras entregues com",
      titleHighlight: "precisão técnica",
      intro: "Uma seleção de obras residenciais, clínicas, corporativas e de infraestrutura executadas pela equipe Polaris.",
      sheetLabels: { area: "Área / Porte", sistema: "Sistema", local: "Local" },
      challengeLabel: "Desafio",
      countSingular: "obra exibida",
      countPlural: "obras exibidas",
      solutionLabel: "Solução executada",
    },
    sobre: {
      breadcrumb: "Sobre",
      title: "Engenharia térmica sem improvisos, do",
      titleHighlight: "projeto ao pós-venda",
      photoSeal: "Equipe própria credenciada • NR-10 & NR-35",
      storyEyebrow: "Posicionamento",
      storyTitle: "Nascida para elevar o",
      storyTitleHighlight: "padrão do setor",
      story: [
        "A Polaris Climatização surgiu em Ribeirão Preto com um objetivo claro: substituir instalações improvisadas por engenharia documentada. Em um mercado acostumado a furos tortos, tubulação de alumínio e garantias perdidas, decidimos trabalhar como uma empresa de engenharia.",
        "Isso significa limpeza rigorosa no ambiente do cliente, com proteção de móveis, pisos e pintura; cumprimento dos prazos combinados com a obra; e responsabilidade técnica formal, com ART e nota fiscal em cada serviço.",
        "Hoje atendemos residências de alto padrão, clínicas, escritórios e construtoras em Ribeirão Preto e região, sempre com equipe própria, treinada e credenciada.",
      ],
      commitmentsEyebrow: "Compromissos",
      commitmentsTitle: "Os 4 compromissos da",
      commitmentsTitleHighlight: "engenharia Polaris",
      commitments: [
        {
          icon: "shield-check",
          title: "Instalação Limpa e Protegida",
          description: "Proteção de móveis, pisos e pintura do início ao fim, com limpeza completa ao final da execução.",
        },
        {
          icon: "wrench",
          title: "Garantia Preservada do Fabricante",
          description: "Procedimentos alinhados ao manual técnico de cada marca, registrados com nota fiscal.",
        },
        {
          icon: "file-check",
          title: "Conformidade Legal (PMOC + ART)",
          description: "Responsabilidade técnica formal e documentação pronta para a Vigilância Sanitária.",
        },
        {
          icon: "map-pin",
          title: "Cobertura Regional",
          description: "Ribeirão Preto, Bonfim Paulista, Jardinópolis, Sertãozinho, Cravinhos e condomínios da região.",
        },
      ] satisfies readonly Commitment[],
    },
    contato: {
      breadcrumb: "Contato",
      title: "Fale com nossa",
      titleHighlight: "equipe técnica",
      intro: "Monte seu pedido em 30 segundos ou fale direto com o comercial pelo WhatsApp.",
      cards: {
        whatsapp: "WhatsApp Comercial & Obras",
        address: "Endereço Base",
        coverage: "Área de Cobertura",
        hours: "Horário de Atendimento",
        social: "Redes & E-mail",
      },
    },
  },

  closingCta: {
    eyebrow: "Próximo passo",
    title: "Vamos dimensionar o conforto da sua",
    titleHighlight: "obra ou empresa?",
    text: "Orçamento sem compromisso, com indicação técnica da carga térmica e do sistema adequado para o seu espaço.",
    secondary: "Montar orçamento",
  },

  footer: {
    specialtiesTitle: "Especialidades",
    specialties: ["Split & Inverter", "Sistemas VRF", "Contratos PMOC (ART)", "Manutenção Preventiva"],
    navTitle: "Navegação",
    contactTitle: "Contato & Cobertura",
    copyright: "© 2026 Polaris Climatização — Todos os direitos reservados.",
    credit: { label: "Desenvolvido por Shift Tab", href: "#" },
  },
} as const;

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

export function whatsappLink(message: string = client.contact.whatsappDefaultMessage): string {
  return `https://wa.me/${client.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function serviceWhatsappMessage(serviceTitle: string): string {
  return `Olá, Polaris Climatização! Gostaria de um orçamento para: ${serviceTitle}.`;
}

export function projectWhatsappMessage(project: Pick<Project, "title" | "whatsappLabel">): string {
  return `Olá, Polaris Climatização! Vi o projeto "${project.title}" no site e quero um projeto semelhante de ${project.whatsappLabel}.`;
}
