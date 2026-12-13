import type { CertificationItem, ExperienceItem } from '../types/portfolio';

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'evol-interbank',
    company: 'EVOL',
    client: 'Client: Interbank',
    role: {
      en: 'Semi-Senior Data Engineer',
      es: 'Semi-Senior Data Engineer',
    },
    period: {
      en: 'NOV 2026 — PRESENT',
      es: 'NOV 2026 — PRESENTE',
    },
    location: { en: 'Lima, Peru', es: 'Lima, Perú' },
    domain: 'BANKING · REGULATORY DATA',
    problem: {
      en: 'Legacy regulatory reporting pipelines for Peru’s banking regulator (SBS) needed modernization into a scalable, auditable cloud-native datamart.',
      es: 'Los pipelines legacy de reportería regulatoria para la SBS requerían modernizarse hacia un datamart cloud-native escalable y auditable.',
    },
    architecture: {
      en: 'PySpark ETL pipelines in AWS Glue feeding modeled datamart tables in Amazon Redshift, orchestrated on strict regulatory schedules via Apache Airflow.',
      es: 'Pipelines ETL en PySpark sobre AWS Glue alimentando tablas modeladas en Amazon Redshift, orquestados con Apache Airflow para cargas regulatorias programadas.',
    },
    impact: [
      {
        metric: 'AWS NATIVE',
        detail: {
          en: 'Migrating Interbank’s SBS regulatory datamart from legacy infra to AWS',
          es: 'Migración del datamart regulatorio SBS de Interbank hacia arquitectura AWS',
        },
      },
      {
        metric: 'PYSPARK + AIRFLOW',
        detail: {
          en: 'Automated Glue ETL & Redshift dimensional modeling for regulatory SLA loads',
          es: 'ETL automatizado en Glue y modelado en Redshift para cargas con SLA regulatorio',
        },
      },
    ],
    stack: ['AWS Glue', 'PySpark', 'Amazon Redshift', 'Apache Airflow', 'SQL', 'Data Modeling'],
  },
  {
    id: 'belcorp-mle',
    company: 'Belcorp',
    client: 'Analytics Center of Excellence (ACoE)',
    role: {
      en: 'Machine Learning Engineer',
      es: 'Machine Learning Engineer',
    },
    period: {
      en: 'MAR 2026 — OCT 2026',
      es: 'MAR 2026 — OCT 2026',
    },
    location: { en: 'Lima, Peru', es: 'Lima, Perú' },
    domain: 'RETAIL ML · FINOPS · FORECASTING',
    problem: {
      en: 'High Kubernetes cloud bills, 7.5-hour EMR data-prep bottlenecks, and forecast accuracy gaps were limiting commercial scale across regional markets.',
      es: 'Altos costos en Kubernetes, cuellos de botella de 7.5 horas en EMR y brechas de precisión en pronósticos limitaban el escalamiento comercial.',
    },
    architecture: {
      en: 'Redesigned EKS compute/network topology, optimized Spark jobs on Amazon EMR, upgraded global cosmetics forecasting features, and shipped a production propensity engine.',
      es: 'Rediseño de cómputo y red en EKS, optimización de jobs Spark en Amazon EMR, mejoras de features/modelo en Global Forecast y despliegue productivo de propensión.',
    },
    impact: [
      {
        metric: '-56% COST',
        detail: {
          en: 'Cut Colorimeter EKS infra spend via right-sizing & load balancer consolidation',
          es: 'Reducción del costo total de Colorimeter en EKS (right-sizing y menos LBs)',
        },
      },
      {
        metric: '-80% RUNTIME',
        detail: {
          en: 'Accelerated Amazon EMR ROD data prep from 7.5 hours down to 1.5 hours per run',
          es: 'Aceleración de preparación en Amazon EMR (ROD) de 7.5 horas a 1.5 horas',
        },
      },
      {
        metric: '+15% SALES',
        detail: {
          en: 'Production propensity model for consultant sampling driving incremental revenue',
          es: 'Modelo de propensión en producción para muestras generando hasta 15% más ventas',
        },
      },
      {
        metric: '44% → 38% wMAPE',
        detail: {
          en: 'Improved Global Cosmetics Forecast accuracy through feature & model upgrades',
          es: 'Mejora del pronóstico Global de cosméticos reduciendo wMAPE de 44% a 38%',
        },
      },
    ],
    stack: ['Amazon EKS', 'Amazon EMR', 'PySpark', 'AWS SageMaker', 'Python', 'MLflow', 'Terraform'],
  },
  {
    id: 'outlier-reviewer',
    company: 'Outlier',
    client: 'Frontier LLM Evaluation',
    role: {
      en: 'AI Data Trainer — Promoted to Reviewer (HVQA)',
      es: 'AI Data Trainer — Promovido a Reviewer (HVQA)',
    },
    period: {
      en: 'MAR 2026 — PRESENT',
      es: 'MAR 2026 — PRESENTE',
    },
    location: { en: 'Remote — Peru', es: 'Remoto — Perú' },
    domain: 'LLM EVALUATION · ADVERSARIAL SWE/MLE',
    problem: {
      en: 'State-of-the-art foundation models require adversarial engineering benchmarks, deterministic unit tests, and rigorous grading rubrics to surface failure modes.',
      es: 'Los modelos de frontera requieren benchmarks adversarios de ingeniería, pruebas unitarias deterministas y rúbricas estrictas para detectar fallos reales.',
    },
    architecture: {
      en: 'Multi-layered adversarial task design, automated unit test suites, and QA review workflows across software engineering and machine learning domains.',
      es: 'Diseño de tareas adversarias multicapa, suites de pruebas unitarias automatizadas y flujos de auditoría QA en ingeniería de software y ML.',
    },
    impact: [
      {
        metric: '50+ HVQA',
        detail: {
          en: 'Promoted to Reviewer on OpenClaw Atlas; achieved HVQA status validating rubrics & unit tests',
          es: 'Promovido a Reviewer en OpenClaw Atlas con estatus HVQA validando rúbricas y unit tests',
        },
      },
      {
        metric: '100+ RANKINGS',
        detail: {
          en: 'Promoted to Reviewer on Mime Orchard across SWE and MLE technical evaluations',
          es: 'Promovido a Reviewer en Mime Orchard tras 100+ evaluaciones de SWE y MLE',
        },
      },
    ],
    stack: ['LLM Evaluation', 'Adversarial Testing', 'Unit Testing', 'Python', 'SWE Rubrics'],
  },
  {
    id: 'belcorp-intern',
    company: 'Belcorp',
    client: 'Analytics Center of Excellence (ACoE)',
    role: {
      en: 'ML Engineer Intern',
      es: 'Practicante de Machine Learning Engineering',
    },
    period: {
      en: 'AUG 2025 — FEB 2026',
      es: 'AGO 2025 — FEB 2026',
    },
    location: { en: 'Lima, Peru', es: 'Lima, Perú' },
    domain: 'MLOPS · FORECASTING · SAGEMAKER',
    problem: {
      en: 'SKU-by-tone demand estimates needed reliable production delivery across downstream retail systems while personalization model training took 2 hours per cycle.',
      es: 'Las estimaciones de demanda por SKU y tono debían integrarse de forma confiable en sistemas downstream mientras el entrenamiento demoraba 2 horas.',
    },
    architecture: {
      en: 'End-to-end production deployment of Colorimeter Forecast serving 10+ downstream integrations and migration of personalization training workloads to AWS SageMaker.',
      es: 'Despliegue productivo completo de Colorimeter Forecast para 10+ integraciones downstream y migración de entrenamiento de personalización a AWS SageMaker.',
    },
    impact: [
      {
        metric: '43% → 35% wMAPE',
        detail: {
          en: 'Led Colorimeter Forecast rollout serving 10+ downstream integrations',
          es: 'Lideró el despliegue productivo de Colorimeter Forecast para 10+ integraciones',
        },
      },
      {
        metric: '2h → 35m',
        detail: {
          en: 'Cut personalization-model training time by 70% via AWS SageMaker migration',
          es: 'Reducción de entrenamiento de 2 horas a 35 minutos migrando a AWS SageMaker',
        },
      },
    ],
    stack: ['AWS SageMaker', 'SageMaker Pipelines', 'Python', 'Docker', 'CI/CD'],
  },
  {
    id: 'interbank-intern',
    company: 'Interbank',
    client: 'Analytics Center of Excellence (ACoE)',
    role: {
      en: 'Campaign Intelligence Intern',
      es: 'Practicante de Campaign Intelligence',
    },
    period: {
      en: 'JAN 2025 — AUG 2025',
      es: 'ENE 2025 — AGO 2025',
    },
    location: { en: 'Lima, Peru', es: 'Lima, Perú' },
    domain: 'BANKING ANALYTICS · SAGEMAKER',
    problem: {
      en: 'Weekly campaign delivery took 5 hours manually and lacked a data-driven contact policy to optimize monthly touches per banking channel.',
      es: 'La entrega semanal de campañas tomaba 5 horas y faltaba una política de contacto basada en datos para optimizar impactos mensuales por canal.',
    },
    architecture: {
      en: 'Consolidated automated campaign delivery model paired with an AWS SageMaker ML framework predicting optimal monthly touches per channel and product.',
      es: 'Modelo consolidado de entrega automatizada junto a un framework ML en AWS SageMaker para estimar contactos óptimos por canal y producto.',
    },
    impact: [
      {
        metric: '5h → 20m',
        detail: {
          en: 'Slashed weekly campaign execution time by 93% with a consolidated delivery model',
          es: 'Redujo la ejecución semanal de campañas en 93% (de 5 horas a 20 minutos)',
        },
      },
      {
        metric: 'CONTACT ML',
        detail: {
          en: 'Built SageMaker ML framework optimizing segmented channel conversion efficiency',
          es: 'Construyó framework ML en SageMaker optimizando eficiencia de conversión por canal',
        },
      },
    ],
    stack: ['AWS SageMaker', 'Python', 'SQL', 'Channel Analytics'],
  },
];

export const EDUCATION = {
  institution: 'Universidad de Lima',
  degree: {
    en: 'BSc in Systems Engineering — Software Engineering Specialization',
    es: 'Ingeniería de Sistemas — Especialización en Ingeniería de Software',
  },
  period: {
    en: 'APR 2022 — DEC 2026',
    es: 'ABR 2022 — DIC 2026',
  },
  gpa: '3.9 / 4.0 (18.45/20)',
  honors: [
    {
      badge: '#1 RANK',
      text: {
        en: 'Merit Scholarship (2024-1) for ranking 1st place in Systems Engineering (2023-2) · Top 10% of class',
        es: 'Beca de Mérito (2024-1) por 1.er puesto en Ingeniería de Sistemas (2023-2) · Décimo superior',
      },
    },
    {
      badge: '2ND / 90+',
      text: {
        en: '2nd Place at Hackathon AI Telecom Challenge 2026 (Movistar Peru & U. de Lima) with COBI / SON-IA',
        es: '2.º Lugar en Hackathon AI Telecom Challenge 2026 (Movistar Perú & U. de Lima) con COBI / SON-IA',
      },
    },
    {
      badge: 'EXHIBITION',
      text: {
        en: 'Selected Final Project Exhibition (2024) — Secure web service with SHA-256, Timestamping & Steganography',
        es: 'Exposición de Proyecto Final (2024) — Servicio web seguro con SHA-256, Timestamping y Esteganografía',
      },
    },
  ],
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'aws-mle',
    provider: 'AWS',
    name: 'AWS Certified Machine Learning Engineer – Associate',
    issued: 'FEB 2026',
    credentialUrl: 'https://www.credly.com/badges/212dbab8-6194-4630-aa70-3fba979979ed/linked_in_profile',
    featured: true,
  },
  {
    id: 'aws-de',
    provider: 'AWS',
    name: 'AWS Certified Data Engineer – Associate',
    issued: 'MAR 2026',
    credentialUrl: 'https://www.credly.com/badges/9f416081-e3d7-4128-9f5d-f666ad74f28c/linked_in_profile',
    featured: true,
  },
  {
    id: 'aws-saa',
    provider: 'AWS',
    name: 'AWS Certified Solutions Architect – Associate',
    issued: 'MAR 2026',
    credentialUrl: 'https://www.credly.com/badges/0d0a8ae1-693e-43fa-a450-b3fb87bd369e/linked_in_profile',
    featured: true,
  },
  {
    id: 'aws-dva',
    provider: 'AWS',
    name: 'AWS Certified Developer – Associate',
    issued: 'MAR 2026',
    credentialUrl: 'https://www.credly.com/badges/0e4e777b-f386-4112-8215-b2e777e4d1ea/linked_in_profile',
  },
  {
    id: 'aws-cloudops',
    provider: 'AWS',
    name: 'AWS Certified CloudOps Engineer – Associate',
    issued: 'JUL 2026',
    credentialUrl: 'https://www.credly.com/badges/76048828-0f75-4ee5-8599-94f94d2e7272/linked_in_profile',
  },
  {
    id: 'oci-migration',
    provider: 'OCI',
    name: 'OCI 2025 Migration Architect Certified Professional',
    issued: 'OCT 2025',
    credentialUrl:
      'https://catalog-education.oracle.com/ords/certview/sharebadge?id=C20D056E35528FFAA8FCB5F0582D25D0C5047058F78471FD941C0A5302F01E31',
    featured: true,
  },
  {
    id: 'oci-multicloud',
    provider: 'OCI',
    name: 'OCI 2025 Certified Multicloud Architect Professional',
    issued: 'OCT 2025',
    credentialUrl:
      'https://catalog-education.oracle.com/ords/certview/sharebadge?id=2C8730AB660A29BBDDB6FDD48C99C78EBF029ED115E06245A0D08894D84D705A',
  },
  {
    id: 'oci-dev-pro',
    provider: 'OCI',
    name: 'OCI 2025 Certified Developer Professional',
    issued: 'OCT 2025',
    credentialUrl:
      'https://catalog-education.oracle.com/ords/certview/sharebadge?id=2AB42F5ED56966FE71EAD4DFBCAB190720ADF0A8648DED831E5D09FD7434C7C9',
  },
  {
    id: 'oci-architect',
    provider: 'OCI',
    name: 'OCI 2025 Certified Architect Associate',
    issued: 'SEP 2025',
    credentialUrl:
      'https://catalog-education.oracle.com/ords/certview/sharebadge?id=E63882F6CB698510A51EF106A8E87D770B64703828811094EBA01D9382DCA854',
  },
  {
    id: 'nvidia-cuda',
    provider: 'AI / GPU',
    name: 'NVIDIA Fundamentals of Accelerated Computing with CUDA C/C++',
    issued: 'OCT 2024',
    credentialUrl: 'https://learn.nvidia.com/certificates?id=SkWdsCkjTdSGZ6s8Tvv5dQ#',
    featured: true,
  },
  {
    id: 'google-genai',
    provider: 'AI / GPU',
    name: 'Google Generative AI Leader Certification',
    issued: 'JUL 2026',
    credentialUrl: 'https://www.credly.com/earner/earned/badge/42eec855-d9df-4814-ba7c-b9a63fea9ea5',
  },
  {
    id: 'ms-copilot',
    provider: 'AI / GPU',
    name: 'Microsoft GitHub Copilot Certification',
    issued: 'DEC 2025',
    credentialUrl:
      'https://learn.microsoft.com/api/credentials/share/en-us/GabrielWalterYsidroPalomino-6818/E9BDCE749BB485B6?sharingId',
  },
];
