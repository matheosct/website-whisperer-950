import boardImage from "@/assets/roda-da-fortuna-config.png.asset.json";
import matchImage from "@/assets/roda-da-fortuna-partida.png.asset.json";
import revealImage from "@/assets/jogo-de-revelacao-selecao.png.asset.json";
import sissGeoRegistrosImage from "@/assets/dashboard-siss-geo-registros.png.asset.json";
import sissGeoColaboradoresImage from "@/assets/dashboard-siss-geo-colaboradores.png.asset.json";
import sissGeoInsightsImage from "@/assets/dashboard-siss-geo-insights.png.asset.json";

export type Skill = { name: string };

export type ProjectBlock =
  | { type: "heading"; content: string }
  | { type: "text"; content: string }
  | { type: "image"; src: string; alt: string; caption?: string };

export type Project = {
  title: string;
  category: string;
  image: string;
  href?: string;
  tags: string[];
  summary: string;
  blocks: ProjectBlock[];
};

export type TimelineEntry = {
  period: string;
  title: string;
  org: string;
  details?: string[];
};

export const profile = {
  name: "Matheus Costa",
  role: "Product Designer · UX/UI",
  summary:
    "Product designer focado em UX/UI: pesquisa, arquitetura de informação, design systems e interfaces de produtos digitais.",
  location: "Rio de Janeiro, Brasil",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "linkedin" as const },
    { label: "Behance", href: "https://www.behance.net/", icon: "behance" as const },
    { label: "E-mail", href: "mailto:contato@exemplo.com", icon: "mail" as const },
  ],
};

export const about = [
  "Mais de 6 anos projetando produtos digitais — web e mobile — em saúde pública, educação, governo e e-commerce. Atuo do problema à entrega: pesquisa com usuários, fluxos, wireframes, protótipos e interface final.",
  "Trabalho orientado a evidências e a design systems escaláveis, em colaboração diária com pesquisa, engenharia e gestão de produto, acompanhando a implementação e a evolução das interfaces.",
];

export const skills: Skill[] = [
  { name: "Photoshop" },
  { name: "Illustrator" },
  { name: "InDesign" },
  { name: "Figma" },
  { name: "Python" },
  { name: "SQL" },
  { name: "ChatGPT" },
  { name: "Lovable" },
  { name: "V0" },
  { name: "Antigravity" },
];

export const projects: Project[] = [
  {
    title: "Roda da Fortuna",
    category: "Web App · Jogo multiplayer",
    image: boardImage.url,
    href: "https://roda-fortuna.vercel.app/",
    tags: ["Next.js", "React", "TypeScript", "Canvas", "Multiplayer"],
    summary:
      "Adaptação multiplayer do jogo Roda da Fortuna: os participantes giram uma roleta de pontuação, escolhem letras para revelar uma palavra ou frase e podem tentar resolver o enigma.",
    blocks: [
      { type: "heading", content: "Ideia" },
      {
        type: "text",
        content:
          "O site é uma adaptação multiplayer do jogo Roda da Fortuna: os participantes giram uma roleta de pontuação, escolhem letras para revelar uma palavra ou frase e podem tentar resolver o enigma. O objetivo é tornar a partida simples de configurar e divertida para jogar em grupo, com palavras personalizadas e importação em lote por arquivo .txt.",
      },
      { type: "heading", content: "Estrutura de desenvolvimento" },
      {
        type: "text",
        content:
          "A aplicação foi construída em Next.js com React e TypeScript. A página inicial alterna entre a configuração da partida e o tabuleiro; componentes separados cuidam da roleta desenhada em canvas, do teclado, do painel de letras, dos jogadores e do gerenciamento de palavras. O estado do jogo controla os turnos, as rodadas, as letras usadas, os pontos e os resultados da roleta.",
      },
      {
        type: "image",
        src: matchImage.url,
        alt: "Tabuleiro do jogo em partida, com roleta de pontuação, painéis de jogadores e teclado virtual",
        caption: "Tabuleiro em partida: roleta de pontuação, painéis de jogadores e teclado.",
      },
      { type: "heading", content: "Principais desafios" },
      {
        type: "text",
        content:
          "Os pontos mais delicados foram coordenar o estado e as regras entre jogadores e rodadas, sincronizar o resultado visual da roleta com o segmento selecionado e organizar os controles para diferentes tamanhos de tela. Também foi necessário ajustar a estrutura JSX e alinhar tipos compartilhados entre componentes; após essas correções, a verificação TypeScript concluiu sem erros.",
      },
    ],
  },
  {
    title: "Jogo de Revelação",
    category: "Web App · Jogo visual",
    image: revealImage.url,
    href: "https://jogo-imagem-revelacao.vercel.app/",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    summary:
      "Jogo de adivinhação visual: a pessoa envia uma ou mais imagens JPG e tenta descobrir o que mostram à medida que partes de uma grade 4×4 são reveladas.",
    blocks: [
      { type: "heading", content: "Ideia e concepção" },
      {
        type: "text",
        content:
          "O site é um jogo de adivinhação visual: a pessoa envia uma ou mais imagens JPG e tenta descobrir o que mostram à medida que partes de uma grade 4×4 são reveladas. A experiência começa com uma tela de seleção de imagens e segue para uma área de jogo com controles para revelar uma parte aleatória, mostrar a solução completa ou avançar para a próxima imagem.",
      },
      { type: "heading", content: "Estrutura de desenvolvimento" },
      {
        type: "text",
        content:
          "Foi desenvolvido como uma aplicação React com Next.js App Router. A página principal controla a seleção em lote e a navegação entre as imagens; componentes separados cuidam do upload e do tabuleiro. O tabuleiro mantém o estado das peças reveladas e exibe cada trecho da imagem alinhado à posição correspondente na grade. A interface usa Tailwind CSS e componentes shadcn/ui, com ícones Lucide e tokens de cor para manter a identidade visual consistente.",
      },
      { type: "heading", content: "Principais desafios" },
      {
        type: "text",
        content:
          "Os desafios centrais foram gerir uma sequência de imagens sem perder o estado esperado do jogo, revelar peças aleatórias sem repetições e mapear corretamente os 16 recortes para a imagem original. Também foi importante preservar a proporção da imagem sem distorção, garantir que a solução revele o tabuleiro inteiro sem cobri-lo com elementos flutuantes e manter a grade contínua, sem espaços nem cantos arredondados.",
      },
    ],
  },
  {
    title: "Dashboard SISS-Geo",
    category: "Dashboard · Ciência cidadã",
    image: sissGeoRegistrosImage.url,
    href: "https://sissgeo-dashboard.vercel.app/",
    tags: ["TypeScript", "CSV", "Dashboards", "UX de dados", "IA"],
    summary:
      "Painel de inteligência ambiental que transforma dados de ciência cidadã sobre fauna silvestre em registros, análises de colaboradores, insights e previsões.",
    blocks: [
      { type: "heading", content: "Concepção da ideia" },
      {
        type: "text",
        content:
          "O SISS-Geo reunia milhares de dados de ciência cidadã sobre fauna silvestre, mas essas informações viviam dispersas em planilhas CSV estáticas, sem correlação direta entre os voluntários e as observações de campo.",
      },
      {
        type: "text",
        content:
          "A proposta central foi criar um painel de inteligência ambiental estruturado em camadas progressivas de decisão: Registros (Operação), para entender o que está acontecendo agora — volume, espécies e locais; Colaboradores (Pessoas), para identificar quem está gerando os dados — cidadãos, especialistas e distribuição geográfica; Insights (Correlações), para compreender por que os padrões acontecem — qualidade do dado versus formação, retenção temporal, sazonalidade e funil; e Robots (Previsão e IA), para indicar o que vai acontecer ou onde agir — projeção para 7 dias, similaridade ecológica entre estados e detecção estatística de anomalias.",
      },
      { type: "heading", content: "Estrutura de desenvolvimento" },
      {
        type: "text",
        content:
          "A arquitetura modular de dados começa pela ingestão e tratamento em src/lib, com parsers robustos para lidar com codificações variadas, como ISO-8859-1, e delimitadores como ponto e vírgula, além da normalização de estados (UFs) e do cálculo de métricas em memória.",
      },
      {
        type: "text",
        content:
          "Na camada de estado, hooks reativos em src/hooks, como useRegistros e useColaboradores, alimentam todo o ecossistema com dados desacoplados da interface visual. A apresentação em src/components e src/pages usa componentes dedicados com foco em densidade de informação: tabelas com larguras travadas, mapas coropléticos, heatmaps e cards analíticos.",
      },
      {
        type: "text",
        content:
          "A transparência algorítmica foi tratada como parte da UX de dados: cada métrica avançada — Índice de Shannon-Wiener, Similaridade Cosseno, Regressão Linear e IQR — conta com tooltips explicativos acessíveis diretamente no card, desmistificando o cálculo para o gestor sem formação matemática.",
      },
      {
        type: "image",
        src: sissGeoColaboradoresImage.url,
        alt: "Visão de colaboradores do Dashboard SISS-Geo, com indicadores regionais e tabela analítica",
        caption: "Colaboradores: distribuição por região e tabela analítica com filtros.",
      },
      { type: "heading", content: "Principais desafios" },
      {
        type: "text",
        content:
          "A higienização e a interoperabilidade dos CSVs exigiram validação sanitária antes de qualquer cálculo estatístico. Diferenças de formato, colunas ausentes e campos corrompidos precisavam ser tratados para evitar distorções nos painéis.",
      },
      {
        type: "text",
        content:
          "Correlacionar bases distintas foi outro desafio: conectar os registros de campo ao perfil de colaboradores sem um banco relacional persistente exigiu cruzamentos relacionais otimizados em JavaScript e TypeScript no próprio cliente.",
      },
      {
        type: "text",
        content:
          "Também foi preciso equilibrar rigor estatístico e usabilidade. Na detecção de anomalias por IQR, por exemplo, a calibração focou no limite inferior (Q1), pois, no monitoramento biológico, a ausência ou queda drástica de um animal é o verdadeiro alerta crítico de conservação, enquanto picos superiores costumam refletir mutirões ou engajamento pontual.",
      },
      {
        type: "text",
        content:
          "No design das tabelas analíticas, a ordenação alfabética comum em múltiplas colunas foi substituída por filtros multisseletivos com larguras fixas, permitindo cruzamentos rápidos sem desalinhar a leitura do usuário.",
      },
      {
        type: "image",
        src: sissGeoInsightsImage.url,
        alt: "Visão de insights do Dashboard SISS-Geo, com clusterização de usuários e diversidade de espécies por região",
        caption: "Insights: perfis de usuários ativos e diversidade de espécies por região.",
      },
    ],
  },
];

export const education: TimelineEntry[] = [
  {
    period: "2026 — Hoje",
    title: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    org: "Instituto Infnet",
  },
  {
    period: "2014 — 2019",
    title: "Bacharelado em Comunicação Visual Design",
    org: "UFRJ — Universidade Federal do Rio de Janeiro",
    details: ["Monitoria voluntária em Análise da Imagem A (2019.1 e 2019.2)"],
  },
  {
    period: "2017 — 2019",
    title: "Tecnólogo em Design Gráfico",
    org: "Faculdade de Tecnologia Senac Rio",
    details: [
      "Monitoria voluntária em Imagem Digital",
      "Monitoria voluntária em Construção de Páginas Web",
    ],
  },
];

export const experience: TimelineEntry[] = [
  {
    period: "10/2025 — Presente",
    title: "Infografista",
    org: "Draw the Law",
    details: [
      "Desenvolvimento de infográficos estáticos para impressão em Figma",
      "Produção de infográficos e documentos interativos para apresentações",
    ],
  },
  {
    period: "06/2021 — Presente",
    title: "Designer Gráfico",
    org: "Fiotec — Fundação de Apoio à Fiocruz",
    details: [
      "Projeto de interfaces UX/UI para aplicações web e mobile na área de saúde pública",
      "Produção de conteúdo visual institucional, incluindo infográficos e apresentações",
      "Criação de peças para campanhas de mídia social com objetivo educacional e informativo",
      "Colaboração com pesquisadores, desenvolvedores e gestores",
    ],
  },
  {
    period: "02/2022 — 03/2023",
    title: "Designer Gráfico e Social Media",
    org: "Monica Pondé",
    details: [
      "Criação de conteúdo visual para mídias sociais e loja online de moda",
      "Tratamento de fotografia de produto e de modelos para e-commerce e campanhas",
      "Produção de peças em motion design para Instagram Stories e Reels",
      "Manutenção da plataforma de e-commerce com foco em UX e branding",
    ],
  },
  {
    period: "02/2021 — 06/2021",
    title: "Designer Gráfico e Social Media",
    org: "SEINFRA — Secretaria de Infraestrutura do Rio de Janeiro",
    details: [
      "Criação de peças institucionais para campanhas impressas e digitais",
      "Reformulação da presença do órgão nas mídias sociais com identidade visual atualizada",
      "Desenvolvimento e manutenção do site oficial, com foco em usabilidade",
      "Apoio à comunicação interna e a materiais visuais de eventos",
    ],
  },
  {
    period: "05/2019 — 01/2021",
    title: "Designer de Produto",
    org: "isFactory",
    details: [
      "Design de UX/UI para dashboards, sites e landing pages de diferentes clientes",
      "Condução de pesquisas com usuários e entrevistas com stakeholders",
      "Produção de wireframes, protótipos interativos e design systems escaláveis",
      "Acompanhamento da implementação junto aos times de desenvolvimento",
    ],
  },
];
