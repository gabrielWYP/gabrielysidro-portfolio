import type { Locale, LocalizedText, ProjectCategory, SectionId } from '../types/portfolio';

export const PROFILE = {
  fullName: 'Gabriel Walter Ysidro Palomino',
  displayName: 'Gabriel Ysidro',
  displayFirst: 'Gabriel',
  displayLast: 'Ysidro',
  handle: 'gawayspa',
  githubHandle: 'gabrielWYP',
  domain: 'gabrielysidro.me',
  cvUrl: '/Gabriel_Ysidro_CV.pdf',
  cvFilename: 'Gabriel_Ysidro_CV.pdf',
  location: 'Lima, Peru · UTC-5',
  email: 'gawayspa@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/gawayspa/',
  githubUrl: 'https://github.com/gabrielWYP',
  role: {
    en: 'Machine Learning Engineer & Data Engineer',
    es: 'Machine Learning Engineer & Data Engineer',
  } satisfies LocalizedText,
  heroStatement: {
    en: 'I build production ML systems, cloud data pipelines on AWS, and self-hosted Kubernetes workloads, from custom PyTorch architectures to live deployments.',
    es: 'Construyo sistemas de ML en producción, pipelines de datos en AWS y cargas autoalojadas en Kubernetes, desde arquitecturas PyTorch propias hasta despliegues reales.',
  } satisfies LocalizedText,
  heroSubnote: {
    en: 'Semi-Senior Data Engineer @ EVOL (Interbank) · AI Reviewer @ Outlier · Ex-MLE @ Belcorp · 5× AWS & 4× OCI Certified',
    es: 'Semi-Senior Data Engineer @ EVOL (Interbank) · AI Reviewer @ Outlier · Ex-MLE @ Belcorp · 5× AWS & 4× OCI Certified',
  } satisfies LocalizedText,
  impactStats: [
    {
      value: '-56%',
      label: { en: 'EKS Infra Cost Cut', es: 'Reducción Costo EKS' },
      context: { en: 'Belcorp Colorimeter', es: 'Colorimeter en Belcorp' },
    },
    {
      value: '-80%',
      label: { en: 'EMR Pipeline Runtime', es: 'Tiempo Pipeline EMR' },
      context: { en: '7.5h → 1.5h / run', es: '7.5h → 1.5h / corrida' },
    },
    {
      value: '+15%',
      label: { en: 'Incremental Sales', es: 'Ventas Incrementales' },
      context: { en: 'Prod Propensity Model', es: 'Modelo Propensión Prod' },
    },
    {
      value: '11+',
      label: { en: 'Cloud & AI Certs', es: 'Certs Cloud & IA' },
      context: { en: '5× AWS · 4× OCI · CUDA', es: '5× AWS · 4× OCI · CUDA' },
    },
  ],
  languages: [
    { code: 'ES', level: { en: 'Native', es: 'Nativo' } },
    { code: 'EN', level: { en: 'C1 · Cambridge 184', es: 'C1 · Cambridge 184' } },
    { code: 'PT', level: { en: 'A2 · Basic', es: 'A2 · Básico' } },
  ],
};

export const UI_COPY: Record<
  Locale,
  {
    slices: { id: SectionId; label: string }[];
    hero: {
      availability: string;
      downloadCv: string;
      exploreProjects: string;
    };
    ribbon: {
      downloadCv: string;
      copyEmail: string;
      copied: string;
    };
    track: {
      kicker: string;
      title: string;
      subtitle: string;
      problemLabel: string;
      archLabel: string;
      impactLabel: string;
    };
    fleet: {
      kicker: string;
      title: string;
      subtitle: string;
      viewStacked: string;
      viewTable: string;
      inspect: string;
      liveNode: string;
      repo: string;
      privateRepo: string;
      categories: { id: 'all' | ProjectCategory; label: string }[];
      tableHeaders: {
        code: string;
        system: string;
        domain: string;
        metric: string;
        endpoint: string;
      };
      drawer: {
        problem: string;
        pipeline: string;
        metrics: string;
        stack: string;
        openLive: string;
        openRepo: string;
        close: string;
      };
    };
    matrix: {
      kicker: string;
      title: string;
      subtitle: string;
      eduKicker: string;
      certsKicker: string;
      certsSubtitle: string;
      verifyBadge: string;
      allCerts: string;
      stackKicker: string;
      stackSubtitle: string;
      hint: string;
      activeProof: string;
      clearSelection: string;
      layers: { id: string; title: string }[];
    };
    handshake: {
      kicker: string;
      titleLine1: string;
      titleLine2: string;
      subtitle: string;
      copyEmail: string;
      emailCopied: string;
      downloadCv: string;
      availability: string;
      footerNode: string;
    };
  }
> = {
  en: {
    slices: [
      { id: 'experience', label: 'Experience' },
      { id: 'projects', label: 'Projects' },
      { id: 'credentials', label: 'Credentials' },
      { id: 'contact', label: 'Contact' },
    ],
    hero: {
      availability: 'Available for ML & Data Engineering roles',
      downloadCv: 'Download CV (PDF)',
      exploreProjects: 'Explore Projects',
    },
    ribbon: {
      downloadCv: 'CV',
      copyEmail: 'Copy Email',
      copied: 'Copied',
    },
    track: {
      kicker: 'Experience',
      title: 'Experience & Impact',
      subtitle:
        'Production ML and data engineering across banking, retail analytics, and frontier LLM evaluation, focused on measurable latency, accuracy, and cost outcomes.',
      problemLabel: 'Challenge',
      archLabel: 'Architecture',
      impactLabel: 'Measured Impact',
    },
    fleet: {
      kicker: 'Production Systems',
      title: 'Selected Systems',
      subtitle:
        'End-to-end machine learning models, multi-agent backends, quantitative engines, and self-hosted Kubernetes workloads running in production.',
      viewStacked: 'Cards',
      viewTable: 'Table',
      inspect: 'Architecture',
      liveNode: 'Live',
      repo: 'GitHub',
      privateRepo: 'Private',
      categories: [
        { id: 'all', label: 'All' },
        { id: 'ml-vision', label: 'ML & Vision' },
        { id: 'quant-data', label: 'Quant & Data' },
        { id: 'agents-ai', label: 'Agents & AI' },
        { id: 'k3s-infra', label: 'K3S Infra' },
      ],
      tableHeaders: {
        code: 'Code',
        system: 'System',
        domain: 'Status',
        metric: 'Key Metric',
        endpoint: 'Actions',
      },
      drawer: {
        problem: 'Engineering Problem',
        pipeline: 'System Pipeline & Architecture',
        metrics: 'Observed Metrics',
        stack: 'Tech Stack',
        openLive: 'Open Live System',
        openRepo: 'View Repository',
        close: 'Close',
      },
    },
    matrix: {
      kicker: 'Credentials & Stack',
      title: 'Credentials & Skills',
      subtitle:
        'Academic foundation, verified cloud and GPU certifications, and a proof-backed technology stack traced directly to production roles and systems.',
      eduKicker: 'Education & Honors',
      certsKicker: 'Verified Certifications',
      certsSubtitle: 'verified cloud, data, ML & GPU credentials',
      verifyBadge: 'Verify',
      allCerts: 'All',
      stackKicker: 'Proof-Backed Stack',
      stackSubtitle:
        'Select any technology to inspect the production roles and systems where it was shipped.',
      hint: 'Select a technology to trace production proof',
      activeProof: 'Shipped in',
      clearSelection: 'Reset',
      layers: [
        { id: 'data-cloud', title: 'Data & Cloud Pipelines' },
        { id: 'ml-llmops', title: 'ML, Vision & LLMOps' },
        { id: 'agents-backend', title: 'Agents & Backend Systems' },
        { id: 'k8s-iac', title: 'Kubernetes, IaC & Observability' },
      ],
    },
    handshake: {
      kicker: 'Contact',
      titleLine1: "Let's Connect",
      titleLine2: 'and ship reliable systems.',
      subtitle:
        'Open to high-impact Machine Learning Engineering, Data Engineering, and AI Systems roles or consulting worldwide.',
      copyEmail: 'Copy Email',
      emailCopied: 'Email Copied',
      downloadCv: 'Download CV (PDF)',
      availability: 'Available for ML & Data Engineering roles',
      footerNode: 'gabrielysidro.me · Containerized on K3S & Traefik',
    },
  },
  es: {
    slices: [
      { id: 'experience', label: 'Experiencia' },
      { id: 'projects', label: 'Proyectos' },
      { id: 'credentials', label: 'Credenciales' },
      { id: 'contact', label: 'Contacto' },
    ],
    hero: {
      availability: 'Disponible para roles de ML & Data Engineering',
      downloadCv: 'Descargar CV (PDF)',
      exploreProjects: 'Explorar Proyectos',
    },
    ribbon: {
      downloadCv: 'CV',
      copyEmail: 'Copiar Email',
      copied: 'Copiado',
    },
    track: {
      kicker: 'Experiencia',
      title: 'Experiencia e Impacto',
      subtitle:
        'Ingeniería de ML y datos en producción en banca, retail analytics y evaluación de LLMs, con foco en resultados medibles de costo, latencia y precisión.',
      problemLabel: 'Desafío',
      archLabel: 'Arquitectura',
      impactLabel: 'Impacto Medido',
    },
    fleet: {
      kicker: 'Sistemas en Producción',
      title: 'Sistemas Seleccionados',
      subtitle:
        'Modelos de machine learning end-to-end, backends multi-agente, motores cuantitativos y cargas en Kubernetes operando en infraestructura propia.',
      viewStacked: 'Tarjetas',
      viewTable: 'Tabla',
      inspect: 'Arquitectura',
      liveNode: 'En vivo',
      repo: 'GitHub',
      privateRepo: 'Privado',
      categories: [
        { id: 'all', label: 'Todos' },
        { id: 'ml-vision', label: 'ML & Visión' },
        { id: 'quant-data', label: 'Quant & Data' },
        { id: 'agents-ai', label: 'Agentes & IA' },
        { id: 'k3s-infra', label: 'Infra K3S' },
      ],
      tableHeaders: {
        code: 'Código',
        system: 'Sistema',
        domain: 'Estado',
        metric: 'Métrica Clave',
        endpoint: 'Acciones',
      },
      drawer: {
        problem: 'Problema de Ingeniería',
        pipeline: 'Pipeline y Arquitectura',
        metrics: 'Métricas Observadas',
        stack: 'Stack Tecnológico',
        openLive: 'Abrir Sistema en Vivo',
        openRepo: 'Ver Repositorio',
        close: 'Cerrar',
      },
    },
    matrix: {
      kicker: 'Credenciales y Stack',
      title: 'Credenciales y Stack',
      subtitle:
        'Formación académica, certificaciones verificadas en cloud y GPU, y un stack tecnológico respaldado directamente por proyectos y roles en producción.',
      eduKicker: 'Formación Académica y Reconocimientos',
      certsKicker: 'Certificaciones Verificadas',
      certsSubtitle: 'credenciales verificadas en cloud, datos, ML y GPU',
      verifyBadge: 'Verificar',
      allCerts: 'Todas',
      stackKicker: 'Stack Respaldado en Producción',
      stackSubtitle:
        'Selecciona cualquier tecnología para ver los roles y sistemas en producción donde se implementó.',
      hint: 'Selecciona una tecnología para ver evidencia en producción',
      activeProof: 'Implementado en',
      clearSelection: 'Limpiar',
      layers: [
        { id: 'data-cloud', title: 'Datos y Pipelines Cloud' },
        { id: 'ml-llmops', title: 'ML, Visión y LLMOps' },
        { id: 'agents-backend', title: 'Agentes y Backend' },
        { id: 'k8s-iac', title: 'Kubernetes, IaC y Observabilidad' },
      ],
    },
    handshake: {
      kicker: 'Contacto',
      titleLine1: 'Conversemos',
      titleLine2: 'y construyamos sistemas reales.',
      subtitle:
        'Disponible para roles de Machine Learning Engineering, Data Engineering y consultoría en sistemas de IA y datos en la nube.',
      copyEmail: 'Copiar Email',
      emailCopied: 'Email Copiado',
      downloadCv: 'Descargar CV (PDF)',
      availability: 'Disponible para roles de ML & Data Engineering',
      footerNode: 'gabrielysidro.me · Contenerizado en K3S y Traefik',
    },
  },
};
