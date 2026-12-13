import type { Locale, LocalizedText } from '../types/portfolio';

export const PROFILE = {
  fullName: 'Gabriel Walter Ysidro Palomino',
  displayFirst: 'GABRIEL',
  displayLast: 'YSIDRO',
  handle: 'gawayspa',
  githubHandle: 'gabrielWYP',
  domain: 'gabrielysidro.me',
  cvUrl: '/Gabriel_Ysidro_CV.pdf',
  cvFilename: 'Gabriel_Ysidro_CV.pdf',
  location: 'LIMA, PE // UTC-5',
  email: 'gawayspa@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/gawayspa/',
  githubUrl: 'https://github.com/gabrielWYP',
  role: {
    en: 'MACHINE LEARNING ENGINEER × DATA ENGINEER',
    es: 'MACHINE LEARNING ENGINEER × DATA ENGINEER',
  } satisfies LocalizedText,
  heroStatement: {
    en: 'I build production ML systems, cloud data pipelines on AWS, and self-hosted Kubernetes fleets—from custom PyTorch architectures to live deployments.',
    es: 'Construyo sistemas de ML en producción, pipelines de datos en AWS y flotas autoalojadas en Kubernetes—desde arquitecturas PyTorch propias hasta despliegues reales.',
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
  marqueeItems: [
    'AWS CERTIFIED ×5',
    'OCI CERTIFIED ×4',
    'K3S SELF-HOSTED FLEET',
    'PYTORCH FROM SCRATCH',
    'PYSPARK + REDSHIFT + AIRFLOW',
    'MULTI-AGENT ORCHESTRATION',
    'NVIDIA CUDA C/C++',
    '2ND PLACE AI TELECOM HACKATHON (90+ TEAMS)',
    'GPA 3.9/4.0 · #1 MERIT SCHOLARSHIP',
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
    slices: { id: string; code: string; label: string }[];
    hero: {
      statusOnline: string;
      exploreFleet: string;
      downloadCv: string;
      contactCta: string;
      scrollHint: string;
      telemetryTag: string;
    };
    ribbon: {
      fleetTag: string;
      downloadCv: string;
      copyEmail: string;
      copied: string;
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
      categories: { id: string; label: string }[];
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
    track: {
      kicker: string;
      title: string;
      subtitle: string;
      problemLabel: string;
      archLabel: string;
      impactLabel: string;
      eduKicker: string;
      certsKicker: string;
      verifyBadge: string;
      allCerts: string;
    };
    matrix: {
      kicker: string;
      title: string;
      subtitle: string;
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
      { id: 'signal', code: '01', label: 'SIGNAL' },
      { id: 'fleet', code: '02', label: 'FLEET' },
      { id: 'track', code: '03', label: 'TRACK' },
      { id: 'matrix', code: '04', label: 'MATRIX' },
      { id: 'handshake', code: '05', label: 'PING' },
    ],
    hero: {
      statusOnline: 'CLUSTER *.GABRIELYSIDRO.ME // ONLINE',
      exploreFleet: 'INSPECT LIVE FLEET',
      downloadCv: 'DOWNLOAD CV [PDF]',
      contactCta: 'START A CONVERSATION',
      scrollHint: 'SCROLL TO LOCK TELEMETRY ROW',
      telemetryTag: 'SYSTEM NODE // 01',
    },
    ribbon: {
      fleetTag: 'K3S FLEET ACTIVE',
      downloadCv: 'CV',
      copyEmail: 'COPY EMAIL',
      copied: 'COPIED',
    },
    fleet: {
      kicker: '02 // PRODUCTION FLEET & RESEARCH SYSTEMS',
      title: 'SYSTEMS THAT ACTUALLY SHIP',
      subtitle:
        'Not toy notebooks. End-to-end ML models, multi-agent backends, quant engines, and live Kubernetes workloads hosted across my own infrastructure.',
      viewStacked: 'SLICE DECK',
      viewTable: 'TERMINAL TABLE',
      inspect: 'INSPECT BLUEPRINT',
      liveNode: 'OPEN LIVE',
      repo: 'REPO',
      privateRepo: 'PRIVATE REPO',
      categories: [
        { id: 'all', label: 'ALL' },
        { id: 'ml-vision', label: 'ML & VISION' },
        { id: 'quant-data', label: 'QUANT & DATA' },
        { id: 'agents-ai', label: 'AGENTS & AI' },
        { id: 'k3s-infra', label: 'K3S INFRA' },
      ],
      tableHeaders: {
        code: 'ID',
        system: 'SYSTEM',
        domain: 'STATUS',
        metric: 'PRIMARY SIGNAL',
        endpoint: 'NODE / ACTION',
      },
      drawer: {
        problem: 'ENGINEERING PROBLEM',
        pipeline: 'SYSTEM PIPELINE & ARCHITECTURE',
        metrics: 'OBSERVED METRICS',
        stack: 'CORE STACK',
        openLive: 'OPEN LIVE SYSTEM',
        openRepo: 'VIEW REPOSITORY',
        close: 'CLOSE [ESC]',
      },
    },
    track: {
      kicker: '03 // EXECUTION TRACK & VERIFIED CREDENTIALS',
      title: 'PROBLEM → ARCHITECTURE → IMPACT',
      subtitle:
        'Production engineering across banking, retail analytics, and frontier LLM evaluation—backed by verified AWS, OCI, and NVIDIA credentials.',
      problemLabel: 'CHALLENGE',
      archLabel: 'ARCHITECTURE',
      impactLabel: 'MEASURED IMPACT',
      eduKicker: 'ACADEMIC FOUNDATION & HONORS',
      certsKicker: 'VERIFIED CREDENTIAL VAULT',
      verifyBadge: 'VERIFY',
      allCerts: 'ALL',
    },
    matrix: {
      kicker: '04 // INTERACTIVE CAPABILITY MATRIX',
      title: 'NO FAKE 90% SKILL BARS',
      subtitle:
        'Click any technology below to trace the exact production systems and roles where I shipped it.',
      hint: 'SELECT A NODE TO TRACE PRODUCTION PROOF',
      activeProof: 'SHIPPED IN',
      clearSelection: 'RESET',
      layers: [
        { id: 'data-cloud', title: 'DATA & CLOUD PIPELINES' },
        { id: 'ml-llmops', title: 'ML, VISION & LLMOPS' },
        { id: 'agents-backend', title: 'AGENTS & BACKEND SYSTEMS' },
        { id: 'k8s-iac', title: 'KUBERNETES, IAC & OBSERVABILITY' },
      ],
    },
    handshake: {
      kicker: '05 // HANDSHAKE PROTOCOL',
      titleLine1: "LET'S ENGINEER",
      titleLine2: 'SYSTEMS THAT SHIP.',
      subtitle:
        'Open to high-impact Machine Learning Engineering, Data Engineering, and AI Systems consulting opportunities worldwide.',
      copyEmail: 'COPY gawayspa@gmail.com',
      emailCopied: 'EMAIL COPIED TO CLIPBOARD',
      downloadCv: 'DOWNLOAD CV (PDF)',
      availability: 'AVAILABLE FOR ROLES & CONSULTING',
      footerNode: 'NODE: GABRIELYSIDRO.ME // CONTAINERIZED ON K3S + TRAEFIK',
    },
  },
  es: {
    slices: [
      { id: 'signal', code: '01', label: 'SEÑAL' },
      { id: 'fleet', code: '02', label: 'FLOTA' },
      { id: 'track', code: '03', label: 'RUTA' },
      { id: 'matrix', code: '04', label: 'MATRIZ' },
      { id: 'handshake', code: '05', label: 'PING' },
    ],
    hero: {
      statusOnline: 'CLÚSTER *.GABRIELYSIDRO.ME // ACTIVO',
      exploreFleet: 'EXPLORAR FLOTA VIVA',
      downloadCv: 'DESCARGAR CV [PDF]',
      contactCta: 'INICIAR CONVERSACIÓN',
      scrollHint: 'SCROLLEA PARA FIJAR LA BARRA DE TELEMETRÍA',
      telemetryTag: 'NODO CENTRAL // 01',
    },
    ribbon: {
      fleetTag: 'FLOTA K3S ACTIVA',
      downloadCv: 'CV',
      copyEmail: 'COPIAR EMAIL',
      copied: 'COPIADO',
    },
    fleet: {
      kicker: '02 // FLOTA EN PRODUCCIÓN Y SISTEMAS DE INVESTIGACIÓN',
      title: 'SISTEMAS QUE SALEN A PRODUCCIÓN',
      subtitle:
        'Sin notebooks de juguete. Modelos de ML end-to-end, backends multi-agente, motores cuantitativos y cargas en Kubernetes corriendo sobre mi propia infraestructura.',
      viewStacked: 'MODO SLICES',
      viewTable: 'TABLA TERMINAL',
      inspect: 'VER ARQUITECTURA',
      liveNode: 'ABRIR WEB',
      repo: 'REPO',
      privateRepo: 'REPO PRIVADO',
      categories: [
        { id: 'all', label: 'TODOS' },
        { id: 'ml-vision', label: 'ML & VISIÓN' },
        { id: 'quant-data', label: 'QUANT & DATA' },
        { id: 'agents-ai', label: 'AGENTES & IA' },
        { id: 'k3s-infra', label: 'INFRA K3S' },
      ],
      tableHeaders: {
        code: 'ID',
        system: 'SISTEMA',
        domain: 'ESTADO',
        metric: 'SEÑAL PRINCIPAL',
        endpoint: 'NODO / ACCIÓN',
      },
      drawer: {
        problem: 'PROBLEMA DE INGENIERÍA',
        pipeline: 'PIPELINE Y ARQUITECTURA',
        metrics: 'MÉTRICAS OBSERVADAS',
        stack: 'STACK PRINCIPAL',
        openLive: 'ABRIR SISTEMA EN VIVO',
        openRepo: 'VER REPOSITORIO',
        close: 'CERRAR [ESC]',
      },
    },
    track: {
      kicker: '03 // TRAYECTORIA Y CREDENCIALES VERIFICADAS',
      title: 'PROBLEMA → ARQUITECTURA → IMPACTO',
      subtitle:
        'Ingeniería en producción en banca, retail analytics y evaluación de LLMs de frontera—respaldada por credenciales verificadas de AWS, OCI y NVIDIA.',
      problemLabel: 'DESAFÍO',
      archLabel: 'ARQUITECTURA',
      impactLabel: 'IMPACTO MEDIDO',
      eduKicker: 'FORMACIÓN ACADÉMICA Y RECONOCIMIENTOS',
      certsKicker: 'BÓVEDA DE CERTIFICACIONES VERIFICADAS',
      verifyBadge: 'VERIFICAR',
      allCerts: 'TODAS',
    },
    matrix: {
      kicker: '04 // MATRIZ INTERACTIVA DE CAPACIDADES',
      title: 'CERO BARRAS FALSAS DE "90%"',
      subtitle:
        'Haz clic en cualquier tecnología para rastrear los proyectos y roles reales donde la llevé a producción.',
      hint: 'SELECCIONA UN NODO PARA VER PRUEBA REAL',
      activeProof: 'DESPLEGADO EN',
      clearSelection: 'LIMPIAR',
      layers: [
        { id: 'data-cloud', title: 'DATOS Y PIPELINES CLOUD' },
        { id: 'ml-llmops', title: 'ML, VISIÓN Y LLMOPS' },
        { id: 'agents-backend', title: 'AGENTES Y BACKEND' },
        { id: 'k8s-iac', title: 'KUBERNETES, IAC Y OBSERVABILIDAD' },
      ],
    },
    handshake: {
      kicker: '05 // PROTOCOLO DE CONTACTO',
      titleLine1: 'CONSTRUYAMOS',
      titleLine2: 'SISTEMAS REALES.',
      subtitle:
        'Disponible para roles de Machine Learning Engineering, Data Engineering y consultoría en sistemas de IA y datos en la nube.',
      copyEmail: 'COPIAR gawayspa@gmail.com',
      emailCopied: 'CORREO COPIADO AL PORTAPAPELES',
      downloadCv: 'DESCARGAR CV (PDF)',
      availability: 'DISPONIBLE PARA ROLES Y CONSULTORÍA',
      footerNode: 'NODO: GABRIELYSIDRO.ME // CONTENERIZADO EN K3S + TRAEFIK',
    },
  },
};
