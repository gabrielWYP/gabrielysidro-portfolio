import type { SkillNode } from '../types/portfolio';

export const PROOF_LABELS: Record<string, { label: string; kind: 'ROLE' | 'SYSTEM'; anchor: string }> = {
  'evol-interbank': { label: 'EVOL · Interbank SBS', kind: 'ROLE', anchor: '#track' },
  'belcorp-mle': { label: 'Belcorp · ML Engineer', kind: 'ROLE', anchor: '#track' },
  'belcorp-intern': { label: 'Belcorp · Colorimeter Forecast', kind: 'ROLE', anchor: '#track' },
  'interbank-intern': { label: 'Interbank · Campaign ML', kind: 'ROLE', anchor: '#track' },
  'outlier-reviewer': { label: 'Outlier · AI Reviewer', kind: 'ROLE', anchor: '#track' },
  'mango-edge-vision': { label: 'Multispectral Mango Vision', kind: 'SYSTEM', anchor: '#fleet' },
  'sonia-movistar': { label: 'SON-IA / COBI Agents', kind: 'SYSTEM', anchor: '#fleet' },
  'marketpulse-quant': { label: 'MarketPulse & Quant Bot', kind: 'SYSTEM', anchor: '#fleet' },
  'whatsapp-business-bot': { label: 'WhatsApp Business Bot', kind: 'SYSTEM', anchor: '#fleet' },
  'sentiment-elections-peru': { label: 'Termómetro Político 2026', kind: 'SYSTEM', anchor: '#fleet' },
  'oracle-ai-apps': { label: 'Asistente Proveedor & Ikigais', kind: 'SYSTEM', anchor: '#fleet' },
  'k3s-cloud-platform': { label: 'K3S Self-Hosted Cloud', kind: 'SYSTEM', anchor: '#fleet' },
};

export const SKILL_NODES: SkillNode[] = [
  // DATA & CLOUD PIPELINES
  {
    id: 'pyspark',
    name: 'PySpark',
    layer: 'data-cloud',
    proofRefs: ['evol-interbank', 'belcorp-mle'],
  },
  {
    id: 'aws-glue',
    name: 'AWS Glue',
    layer: 'data-cloud',
    proofRefs: ['evol-interbank'],
  },
  {
    id: 'amazon-emr',
    name: 'Amazon EMR',
    layer: 'data-cloud',
    proofRefs: ['belcorp-mle'],
  },
  {
    id: 'amazon-redshift',
    name: 'Amazon Redshift',
    layer: 'data-cloud',
    proofRefs: ['evol-interbank'],
  },
  {
    id: 'apache-airflow',
    name: 'Apache Airflow',
    layer: 'data-cloud',
    proofRefs: ['evol-interbank'],
  },
  {
    id: 'oracle-ai-db',
    name: 'Oracle AI DB 23ai / 26ai',
    layer: 'data-cloud',
    proofRefs: ['whatsapp-business-bot', 'oracle-ai-apps', 'sentiment-elections-peru'],
  },
  {
    id: 'postgresql-minio',
    name: 'PostgreSQL + MinIO',
    layer: 'data-cloud',
    proofRefs: ['marketpulse-quant'],
  },
  {
    id: 'sql-modeling',
    name: 'SQL & Data Modeling',
    layer: 'data-cloud',
    proofRefs: ['evol-interbank', 'interbank-intern', 'oracle-ai-apps'],
  },

  // ML, VISION & LLMOPS
  {
    id: 'pytorch',
    name: 'PyTorch',
    layer: 'ml-llmops',
    proofRefs: ['mango-edge-vision', 'sentiment-elections-peru'],
  },
  {
    id: 'sagemaker',
    name: 'AWS SageMaker & Pipelines',
    layer: 'ml-llmops',
    proofRefs: ['belcorp-mle', 'belcorp-intern', 'interbank-intern'],
  },
  {
    id: 'mlflow',
    name: 'MLflow',
    layer: 'ml-llmops',
    proofRefs: ['belcorp-mle', 'marketpulse-quant'],
  },
  {
    id: 'yolo-edge',
    name: 'YOLO / ONNX / INT8 Edge',
    layer: 'ml-llmops',
    proofRefs: ['mango-edge-vision', 'sentiment-elections-peru'],
  },
  {
    id: 'forecasting',
    name: 'Time-Series & Propensity ML',
    layer: 'ml-llmops',
    proofRefs: ['belcorp-mle', 'belcorp-intern', 'marketpulse-quant'],
  },
  {
    id: 'llm-eval',
    name: 'Adversarial LLM Eval & Rubrics',
    layer: 'ml-llmops',
    proofRefs: ['outlier-reviewer'],
  },
  {
    id: 'cuda',
    name: 'CUDA C/C++',
    layer: 'ml-llmops',
    proofRefs: ['mango-edge-vision'],
  },

  // AGENTS & BACKEND SYSTEMS
  {
    id: 'python-fastapi',
    name: 'Python & FastAPI',
    layer: 'agents-backend',
    proofRefs: ['sonia-movistar', 'sentiment-elections-peru', 'oracle-ai-apps', 'marketpulse-quant'],
  },
  {
    id: 'langgraph-agents',
    name: 'Multi-Agent & LangGraph',
    layer: 'agents-backend',
    proofRefs: ['sonia-movistar', 'whatsapp-business-bot'],
  },
  {
    id: 'bedrock-gemini-groq',
    name: 'Bedrock · Gemini · Groq',
    layer: 'agents-backend',
    proofRefs: ['whatsapp-business-bot', 'sonia-movistar', 'belcorp-mle'],
  },
  {
    id: 'oci-queue',
    name: 'OCI Queue Event-Driven',
    layer: 'agents-backend',
    proofRefs: ['whatsapp-business-bot'],
  },
  {
    id: 'typescript-node',
    name: 'TypeScript / Node / React',
    layer: 'agents-backend',
    proofRefs: ['whatsapp-business-bot', 'oracle-ai-apps', 'sentiment-elections-peru'],
  },

  // KUBERNETES, IAC & OBSERVABILITY
  {
    id: 'kubernetes-eks-k3s',
    name: 'Kubernetes (EKS & K3S)',
    layer: 'k8s-iac',
    proofRefs: ['belcorp-mle', 'k3s-cloud-platform', 'sonia-movistar', 'marketpulse-quant'],
  },
  {
    id: 'terraform-cdk',
    name: 'Terraform & AWS CDK',
    layer: 'k8s-iac',
    proofRefs: ['belcorp-mle', 'evol-interbank'],
  },
  {
    id: 'docker-ghcr',
    name: 'Docker & GitHub Actions',
    layer: 'k8s-iac',
    proofRefs: ['k3s-cloud-platform', 'sonia-movistar', 'sentiment-elections-peru', 'marketpulse-quant'],
  },
  {
    id: 'traefik-kustomize',
    name: 'Traefik & Kustomize',
    layer: 'k8s-iac',
    proofRefs: ['k3s-cloud-platform', 'sonia-movistar', 'whatsapp-business-bot', 'oracle-ai-apps'],
  },
  {
    id: 'prometheus-loki',
    name: 'Prometheus · Loki · Grafana',
    layer: 'k8s-iac',
    proofRefs: ['k3s-cloud-platform', 'marketpulse-quant'],
  },
  {
    id: 'oci-cloud',
    name: 'Oracle Cloud (OCI)',
    layer: 'k8s-iac',
    proofRefs: ['k3s-cloud-platform', 'whatsapp-business-bot', 'oracle-ai-apps'],
  },
];
