import type { GlowColor } from './types';

export interface TechBadge {
  name: string;
  src: string;
  origin: 'readme' | 'repos';
}

export interface ProjectItem {
  id: string;
  title: string;
  githubUrl: string;
  language: string;
  languageBadgeUrl: string;
  whatItDoes: string;
  whatItImproves: string;
  painSolved: string;
  glow: GlowColor;
  animation: 'voice-sdr' | 'webscraping' | 'mobile-drive' | 'editais' | 'juris';
}

export interface PortfolioConfig {
  name: string;
  handle: string;
  bio: string;
  photoUrl: string;
  githubProfileUrl: string;
  techBadges: TechBadge[];
  projects: ProjectItem[];
}

export const PORTFOLIO: PortfolioConfig = {
  name: 'Joel Quintana',
  handle: '@joel299',
  bio: 'Desenvolvedor Pleno | N8N, PostgreSQL, APIs REST, Docker, Python e automações com IA. Crio integrações, pipelines e soluções backend orientadas a dados.',
  photoUrl: 'https://avatars.githubusercontent.com/u/243596925?v=4',
  githubProfileUrl: 'https://github.com/joel299',
  techBadges: [
    {
      name: 'n8n',
      src: 'https://img.shields.io/badge/n8n-Workflow%20Automation-EA4B71?style=for-the-badge&logo=n8n&logoColor=white',
      origin: 'readme',
    },
    {
      name: 'PostgreSQL',
      src: 'https://img.shields.io/badge/PostgreSQL-Database-4169E1?style=for-the-badge&logo=postgresql&logoColor=white',
      origin: 'readme',
    },
    {
      name: 'Docker',
      src: 'https://img.shields.io/badge/Docker-Deploy-2496ED?style=for-the-badge&logo=docker&logoColor=white',
      origin: 'readme',
    },
    {
      name: 'Evolution API',
      src: 'https://img.shields.io/badge/Evolution%20API-WhatsApp%20Automation-25D366?style=for-the-badge&logo=whatsapp&logoColor=white',
      origin: 'readme',
    },
    {
      name: 'OpenAI',
      src: 'https://img.shields.io/badge/OpenAI-AI%20Agents-412991?style=for-the-badge&logo=openai&logoColor=white',
      origin: 'readme',
    },
    {
      name: 'TypeScript',
      src: 'https://img.shields.io/badge/TypeScript-Web%20Apps-3178C6?style=for-the-badge&logo=typescript&logoColor=white',
      origin: 'readme',
    },
    {
      name: 'Go',
      src: 'https://img.shields.io/badge/Go-Backend%20%26%20CLI-00ADD8?style=for-the-badge&logo=go&logoColor=white',
      origin: 'repos',
    },
    {
      name: 'Python',
      src: 'https://img.shields.io/badge/Python-Data%20%26%20Scraping-3776AB?style=for-the-badge&logo=python&logoColor=white',
      origin: 'repos',
    },
    {
      name: 'JavaScript',
      src: 'https://img.shields.io/badge/JavaScript-Web-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black',
      origin: 'repos',
    },
    {
      name: 'HTML5',
      src: 'https://img.shields.io/badge/HTML5-Landing%20Pages-E34F26?style=for-the-badge&logo=html5&logoColor=white',
      origin: 'repos',
    },
  ],
  projects: [
    {
      id: 'agentic-voice-sdr',
      title: 'Agentic Voice SDR',
      githubUrl: 'https://github.com/joel299/agentic-voice-sdr',
      language: 'Go',
      languageBadgeUrl:
        'https://img.shields.io/badge/Go-Backend%20%26%20CLI-00ADD8?style=for-the-badge&logo=go&logoColor=white',
      whatItDoes:
        'Realiza ligações ativas com agente de voz, conversa em tempo real e qualifica o interesse do contato.',
      whatItImproves:
        'Aumenta a velocidade do primeiro contato e mantém o atendimento padronizado em escala.',
      painSolved:
        'Elimina tempo gasto pela equipe comercial em discagens repetitivas e leads sem perfil.',
      glow: 'ciano',
      animation: 'voice-sdr',
    },
    {
      id: 'webscraping-toolkit',
      title: 'Webscraping Toolkit',
      githubUrl: 'https://github.com/joel299/webscraping-toolkit',
      language: 'Go',
      languageBadgeUrl:
        'https://img.shields.io/badge/Go-Backend%20%26%20CLI-00ADD8?style=for-the-badge&logo=go&logoColor=white',
      whatItDoes:
        'Varre fontes públicas na web, coleta dados de empresas e organiza tudo em arquivos estruturados.',
      whatItImproves:
        'Acelera a montagem de listas segmentadas com informações prontas para ação comercial.',
      painSolved:
        'Acaba com planilhas montadas à mão e atrasos na prospecção por falta de contatos atualizados.',
      glow: 'verde',
      animation: 'webscraping',
    },
    {
      id: 'Mobile-drive',
      title: 'Mobile Drive',
      githubUrl: 'https://github.com/joel299/Mobile-drive',
      language: 'TypeScript',
      languageBadgeUrl:
        'https://img.shields.io/badge/TypeScript-Web%20Apps-3178C6?style=for-the-badge&logo=typescript&logoColor=white',
      whatItDoes:
        'Acompanha deslocamentos e paradas em um trajeto visual, marcando cada ponto concluído da rota.',
      whatItImproves:
        'Dá visibilidade imediata do andamento das corridas e facilita o controle operacional.',
      painSolved:
        'Reduz a falta de transparência sobre onde o veículo está e quais paradas já foram realizadas.',
      glow: 'laranja',
      animation: 'mobile-drive',
    },
    {
      id: 'webscrapper',
      title: 'Webscrapper de Editais',
      githubUrl: 'https://github.com/joel299/webscrapper',
      language: 'TypeScript',
      languageBadgeUrl:
        'https://img.shields.io/badge/TypeScript-Web%20Apps-3178C6?style=for-the-badge&logo=typescript&logoColor=white',
      whatItDoes:
        'Acessa portais públicos, captura novos editais e empilha os documentos organizados em um painel web.',
      whatItImproves:
        'Centraliza oportunidades publicadas em vários sites em um único fluxo contínuo.',
      painSolved:
        'Evita perder prazos e licitações por checagem manual espalhada em múltiplos portais.',
      glow: 'ciano',
      animation: 'editais',
    },
    {
      id: 'scrapper-juris',
      title: 'Scrapper Juris',
      githubUrl: 'https://github.com/joel299/scrapper-juris',
      language: 'Python',
      languageBadgeUrl:
        'https://img.shields.io/badge/Python-Data%20%26%20Scraping-3776AB?style=for-the-badge&logo=python&logoColor=white',
      whatItDoes:
        'Percorre fontes e documentos jurídicos, extrai trechos relevantes e organiza as informações para consulta.',
      whatItImproves:
        'Reduz o tempo de triagem e torna a pesquisa jurídica mais rápida e consistente.',
      painSolved:
        'Elimina horas de leitura manual repetitiva e risco de deixar passar detalhes importantes.',
      glow: 'azul',
      animation: 'juris',
    },
  ],
};
