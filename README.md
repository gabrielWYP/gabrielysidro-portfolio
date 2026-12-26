# gabrielysidro.me — Portfolio

Personal engineering portfolio for **Gabriel Walter Ysidro Palomino** (Machine Learning Engineer & Data Engineer), designed as a minimalist, high-contrast bilingual (`EN` / `ES`) techno-telemetry deck containerized for K3S + Traefik. It ships an SVG favicon, per-project GitHub repo links, and a static CV download (`public/Gabriel_Ysidro_CV.pdf`).

## Stack

- **Frontend:** Vite 6, React 19, TypeScript, Tailwind CSS v4
- **Motion & Scroll:** GSAP (`ScrollTrigger`), Lenis
- **Runtime:** Multi-stage `node:22-alpine` -> `nginxinc/nginx-unprivileged:1.27-alpine` (UID 101, port `8080`, `readOnlyRootFilesystem` ready, `/health` JSON endpoint)

## Local Development

```bash
npm install
npm run dev
```

## Production Container Verification

```bash
docker compose up --build
# Open http://localhost:8080
# Health probe: http://localhost:8080/health
```

## K3S & Cloudflare Architecture

- **Cloudflare DNS (`gabrielysidro.me`):** Apex `A` record and `www` `CNAME` already point (proxied) to the OCI Load Balancer (`157.151.165.226`) with no conflicting redirect/origin rules.
- **K3S Manifests:** Live in `K3S_Infra/Portfolio/` (namespace `portfolio`, Traefik `IngressRoute` for `gabrielysidro.me` & `www.gabrielysidro.me`, security headers middleware, non-root read-only container).
- **Vocational Test Cutover:** `K3S_Infra/Vocational_Test/04-networking/ingressroute.yaml` now routes `ikigais.app`, `www.ikigais.app`, `vocational-test.gabrielysidro.me`, and `vocational-test.ikigais.app` without claiming `gabrielysidro.me`.
- **CI/CD:** `.github/workflows/ci.yml` verifies the TypeScript & Vite build on pushes and PRs to `main`; `.github/workflows/deploy-k3s.yml` then builds an immutable `arm64` image (`main-<sha12>` + `latest`) to `ghcr.io/gabrielwyp/gabrielysidro-portfolio` on `ubuntu-24.04-arm` and calls the reusable `gabrielwyp/K3S_Infra/.github/workflows/deploy-portfolio.yml@main` (K3S_Infra standard) with `kube-namespace: portfolio` and `public-host: gabrielysidro.me`; also runnable manually via `workflow_dispatch`.
