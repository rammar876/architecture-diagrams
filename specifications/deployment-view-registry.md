# Deployment Architecture View Registry

This registry complements the logical/reference-model figure registry. It
identifies repositories with enough runtime evidence to justify an icon-based
deployment topology.

| ID | Repository | View type | Icon family | Deployment evidence | Current/target distinction | Status |
| --- | --- | --- | --- | --- | --- | --- |
| RA-02-D | `adip-core` | Deployment topology | Provider-neutral | Next.js surfaces, route handlers, orchestration modules, registries, JSON store | Solid current; managed durable store dashed target | Published |
| RA-13-D | `executive-product-showcase` | Deployment topology | Cloudflare | Worker runtime, Sites/Vite configuration, optional D1 and R2 bindings | Solid current; optional bindings dashed | Published |
| RA-15-D | `immigration-intelligence` | Deployment topology | Provider-neutral | React/Vite, FastAPI, services, jobs, PostgreSQL, object storage, optional OpenAI | Solid current; OCR and vector index dashed target | Published |
| RA-16-D | `infinityinfosystems` | Deployment topology | Provider-neutral | Next.js surfaces, server routes, evidence stores, Google Drive and OpenAI integrations | Solid current; authorization and durable store dashed target | Published |
| RA-19-D | `patent-filing-workbench` | Deployment topology | Cloudflare | Cloudflare Workers/Sites, D1, case routes, generation services and external handoff | Solid current; optional integrations dashed | Published |
| RA-26-D | `Cloud-Cost-Aware-Infra-AWS` | Deployment topology | Official AWS Architecture Icons | Terraform scaffold, AWS services named in README and operations documentation | Solid current repository assets; infrastructure capabilities dashed target | Published |
| RA-29-D | `Ramesh-Marella` | Static delivery topology | Provider-neutral | Static HTML, embedded assets, browser delivery and external destinations | Solid current | Published |
| RA-30-D | `ACA-app` | Static delivery topology | Provider-neutral | Static site bundle, GitHub Pages delivery, browser interactions and external links | Solid current; any target transition dashed | Published |
| RA-31-D | `personal-website-app` | Static delivery topology | Provider-neutral | Static site, source repository, DNS/hosting path and intended transition | Solid current; target hosting transition dashed | Published |

## Drawing contract

1. Use tiered architecture zones for audience/edge, application compute,
   integrations, state, and operations.
2. Use service or infrastructure icons inside every deployed component.
3. Label connections with protocols or payloads where the repository evidence
   identifies them.
4. Use official provider icons only when the repository explicitly binds to the
   provider.
5. Use dashed outlines for target, optional, partial, or scaffolded components.
6. Do not invent load balancers, subnets, availability zones, databases,
   queues, or managed services absent from repository evidence.
7. Preserve the original figure as the logical operating view.

## Asset contract

Every published deployment view includes:

- editable Draw.io source;
- SVG web export;
- 2× PNG presentation export;
- single-page PDF publication export;
- inventory entry and automated QA result.
