# Runtime Repository Reference Architectures

Coordinates use the extended `1800 × 1100` canvas. The common title, subtitle,
badge, legend, and evidence-note regions come from the drawing standard.

## RA-02 — ADIP Core governed institutional intelligence runtime

**Repository:** `adip-core`  
**Badge:** `IMPLEMENTED + TARGET`  
**Purpose:** Show the private access boundary, Next.js application surfaces,
governed institutional operating loop, registries, and current JSON persistence.

### Containers

| ID | Label | x | y | w | h |
| --- | --- | ---: | ---: | ---: | ---: |
| Z1 | Restricted access boundary — SSO/MFA target | 60 | 130 | 1680 | 790 |
| Z2 | Experience and API layer | 90 | 175 | 1620 | 170 |
| Z3 | Institutional operating system | 90 | 370 | 1620 | 300 |
| Z4 | Governed state and evidence | 90 | 695 | 1620 | 190 |

### Nodes

| ID | Label | Role | x | y | w | h | Status | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| A1 | Internal operator | Actor | 115 | 225 | 150 | 64 | current | `README.md`, `docs/internal-sign-in.md` |
| A2 | Next.js app surfaces | Process | 330 | 205 | 210 | 90 | current | `app/**/page.tsx` |
| A3 | Route handlers | Process | 620 | 205 | 210 | 90 | current | `app/api/**/route.ts` |
| A4 | Session verification | Control | 920 | 212 | 180 | 76 | current | `modules/auth/session.ts`, `sessionToken.ts` |
| A5 | Audit service | Control | 1210 | 212 | 180 | 76 | current | `modules/audit/*` |
| A6 | Operating-loop orchestrator | Process | 155 | 430 | 225 | 88 | current | `modules/institutional-operating-system/operatingLoopOrchestrator.ts` |
| A7 | Workflow + coordination intelligence | Process | 455 | 410 | 235 | 88 | current | `modules/workflow-intelligence/*`, `modules/coordination-intelligence/*` |
| A8 | Assessment + reasoning intelligence | Process | 455 | 535 | 235 | 88 | current | `modules/assessment-intelligence/*`, `modules/reasoning-intelligence/*` |
| A9 | Recommendation intelligence | Process | 765 | 410 | 220 | 88 | current | `modules/recommendation-intelligence/*` |
| A10 | Governance intelligence | Control | 765 | 535 | 220 | 88 | current | `modules/governance-intelligence/*` |
| A11 | Decision + action proposal | Decision | 1085 | 430 | 190 | 110 | current | `modules/decision-registry/*`, `modules/action-proposal/*` |
| A12 | Apply / commit / rollback | Process | 1370 | 430 | 220 | 88 | current | `modules/product-registry/productCommitService.ts`, `productRollback.ts` |
| A13 | Learning + feedback | Process | 1370 | 555 | 220 | 76 | current | `modules/product-learning/*`, `modules/feedback-signals/*` |
| A14 | Domain, product, policy registries | Data store | 155 | 750 | 245 | 82 | current | `modules/domain-registry/*`, `product-registry/*`, `adaptive-policy/*` |
| A15 | Institutional memory | Data store | 500 | 750 | 210 | 82 | current | `modules/institutional-memory/*` |
| A16 | Knowledge graph + lineage | Data store | 815 | 750 | 210 | 82 | current | `modules/knowledge-graph/*`, `registry-governance/*` |
| A17 | Local JSON runtime store | Data store | 1130 | 750 | 210 | 82 | current | `modules/storage/store.ts`, `data/` |
| A18 | Managed durable store | Data store | 1435 | 750 | 210 | 82 | target | `docs/deployment-topology.md` |

### Connectors

| ID | From.port → To.port | Label | Waypoints | Type |
| --- | --- | --- | --- | --- |
| E1 | A1.E → A2.W | authenticated interaction | — | primary |
| E2 | A2.E → A3.W | commands / queries | — | primary |
| E3 | A3.E → A4.W | verify session | — | control |
| E4 | A4.E → A5.W | actor context | — | control |
| E5 | A3.S50 → A6.N | invoke capability | `(725,330) → (268,330)` | primary |
| E6 | A6.E25 → A7.W25 | coordinate workflow | — | primary |
| E7 | A6.E75 → A8.W25 | evaluate context | `(410,496) → (410,557)` | primary |
| E8 | A7.E → A9.W | candidate action | — | primary |
| E9 | A8.E → A10.W | risk / assessment | — | primary |
| E10 | A9.E → A11.W25 | recommendation | — | primary |
| E11 | A10.E → A11.W75 | policy constraints | — | control |
| E12 | A11.E → A12.W | approved decision | — | human handoff |
| E13 | A12.S → A13.N | outcome | — | primary |
| E14 | A13.W → A6.S | learning loop | `(1325,650) → (268,650)` | feedback |
| E15 | A6.S → A14.N | registry reads | `(268,680) → (278,680)` | primary |
| E16 | A8.S → A15.N | memory read/write | `(573,655) → (605,655)` | primary |
| E17 | A10.S → A16.N | evidence + lineage | `(875,655) → (920,655)` | control |
| E18 | A12.S → A17.N | atomic persistence | `(1480,680) → (1235,680)` | primary |
| E19 | A17.E → A18.W | production migration | — | feedback, dashed |

### Drawing notes

- Make `Z1` a red dashed trust boundary labeled `restricted internal runtime`.
- Draw `A18` with a dashed outline and `(target)` in the label.
- Put a small annotation beside `A4`: `current signed session; Zero Trust SSO/MFA not yet finalized`.
- Do not imply an external LLM; no required model dependency is evidenced in the core runtime.

## RA-15 — Immigration Intelligence Platform

**Repository:** `immigration-intelligence`  
**Badge:** `IMPLEMENTED + TARGET`  
**Purpose:** Show the tenant-scoped evidence-to-filing workflow, current FastAPI
and React implementation, background processing, AI boundary, and durable state.

### Containers

| ID | Label | x | y | w | h |
| --- | --- | ---: | ---: | ---: | ---: |
| Z1 | User and identity boundary | 60 | 130 | 1680 | 120 |
| Z2 | Application tier | 60 | 275 | 1680 | 190 |
| Z3 | Evidence and petition workflow | 60 | 490 | 1680 | 245 |
| Z4 | Data and external services | 60 | 760 | 1680 | 180 |

### Nodes

| ID | Label | Role | x | y | w | h | Status | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| I1 | Applicant / attorney / reviewer | Actor | 105 | 160 | 210 | 64 | current | `docs/security/access-control-model.md` |
| I2 | OIDC identity + tenant context | Control | 410 | 154 | 225 | 76 | current | `apps/api/app/auth/*`, `middleware/vercel_oidc.py` |
| I3 | React + Vite workspace | Process | 115 | 325 | 220 | 88 | current | `apps/web/src/app.tsx`, `apps/web/src/api/*` |
| I4 | FastAPI route layer | Process | 430 | 325 | 215 | 88 | current | `apps/api/app/main.py`, `app/api/*` |
| I5 | Application services | Process | 745 | 325 | 225 | 88 | current | `apps/api/app/services/*`, `petitions/*` |
| I6 | Deterministic workflow + jobs | Process | 1070 | 325 | 235 | 88 | current | `app/workflows/document_pipeline.py`, `jobs/*`, `workers/*` |
| I7 | Audit + telemetry | Control | 1400 | 332 | 210 | 76 | current | `app/audit/*`, `app/telemetry/*` |
| I8 | Upload + secure original storage | Process | 100 | 565 | 205 | 82 | current | `document_routes.py`, `document_storage_service.py` |
| I9 | Parse / OCR / classify | Process | 380 | 565 | 195 | 82 | implemented/target | `parsers/*`, `document_structure/*`; OCR is target in docs |
| I10 | Extract facts + provenance | Process | 650 | 565 | 205 | 82 | current | `extractors/*`, `provenance/*` |
| I11 | Evidence graph + criterion mapping | Process | 930 | 565 | 225 | 82 | current | `evidence_service.py`, `legal_engine_service.py`, `docs/architecture/evidence-graph.md` |
| I12 | Draft + assemble + review | Process | 1230 | 565 | 220 | 82 | current | `drafting/*`, `petitions/assembly_service.py`, `review_service.py` |
| I13 | Human filing release | Human approval | 1510 | 565 | 180 | 82 | current | `filing_release_service.py`, `filing_submission_service.py` |
| I14 | PostgreSQL system of record | Data store | 105 | 815 | 220 | 82 | current | `db/models/*`, `alembic/versions/*` |
| I15 | Object storage backend | Data store | 420 | 815 | 210 | 82 | current/abstracted | `services/storage_backend.py` |
| I16 | Semantic index / pgvector | Data store | 720 | 815 | 210 | 82 | target | `docs/architecture/system-architecture.md` |
| I17 | OpenAI extraction / drafting | External system | 1030 | 815 | 225 | 82 | current optional | `extractors/openai_extractor.py`, `drafting/ai_service.py` |
| I18 | Legal authorities | Data store | 1350 | 815 | 190 | 82 | current | `drafting/legal_authorities.py`, `packages/` |
| I19 | DOCX / filing package | Artifact | 1575 | 815 | 125 | 82 | current | `petitions/docx_export.py`, `filing_package_service.py` |

### Connectors

| ID | From.port → To.port | Label | Waypoints | Type |
| --- | --- | --- | --- | --- |
| E1 | I1.E → I2.W | identity | — | primary |
| E2 | I2.S → I3.N | scoped session | `(523,260) → (225,260)` | control |
| E3 | I3.E → I4.W | HTTPS / JSON | — | primary |
| E4 | I4.E → I5.W | validated command | — | primary |
| E5 | I5.E → I6.W | queued work | — | primary |
| E6 | I4.E75 → I7.W | audit event | `(690,405) → (1365,405)` | control |
| E7 | I6.S → I8.N | start pipeline | `(1188,470) → (203,470)` | primary |
| E8 | I8.E → I9.W | stored document ref | — | primary |
| E9 | I9.E → I10.W | text + structure | — | primary |
| E10 | I10.E → I11.W | facts + source locators | — | primary |
| E11 | I11.E → I12.W | mapped evidence snapshot | — | primary |
| E12 | I12.E → I13.W | reviewable package | — | human handoff |
| E13 | I5.S25 → I14.N | tenant-scoped records | `(801,745) → (215,745)` | primary |
| E14 | I8.S → I15.N | original bytes | `(203,745) → (525,745)` | primary |
| E15 | I10.S → I16.N | embeddings | `(753,745) → (825,745)` | feedback |
| E16 | I10.S75 → I17.N25 | extraction request | `(820,720) → (1086,720)` | primary |
| E17 | I12.S25 → I17.N75 | drafting request | `(1285,720) → (1199,720)` | primary |
| E18 | I17.N → I7.S | usage / cost telemetry | `(1143,750) → (1660,750) → (1660,450)` | control |
| E19 | I18.N → I12.S75 | authorities | `(1445,750) → (1395,750)` | primary |
| E20 | I13.S → I19.N | approved export | `(1600,735) → (1638,735)` | human handoff |

### Drawing notes

- Put `tenant_id enforced` on a red dashed boundary around I2–I15.
- Draw I16 dashed and label it `target`.
- Split I9 label into `Parsing (current)` and `OCR (target)`.
- Add a note at I17: `specialized agents are workflow stages, not autonomous actors`.

## RA-16 — Infinity Info Systems public and internal operations platform

**Repository:** `infinityinfosystems`  
**Badge:** `IMPLEMENTED + TARGET`  
**Purpose:** Separate public publishing surfaces from internal OPS and USCIS
workbenches, then show server routes, AI/document processing, and evidence stores.

### Containers

| ID | Label | x | y | w | h |
| --- | --- | ---: | ---: | ---: | ---: |
| Z1 | Audience channels | 60 | 130 | 1680 | 130 |
| Z2 | Next.js application surfaces | 60 | 285 | 1680 | 195 |
| Z3 | Server-side processing | 60 | 505 | 1680 | 205 |
| Z4 | Evidence, integrations, and exports | 60 | 735 | 1680 | 205 |

### Nodes

| ID | Label | Role | x | y | w | h | Status | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| N1 | Public visitor | Actor | 125 | 165 | 170 | 64 | current | `app/page.tsx`, `app/services/page.tsx` |
| N2 | Internal operator / reviewer | Actor | 420 | 165 | 210 | 64 | current | `app/ops/**`, `app/uscis-review/**` |
| N3 | External validation visitor | Actor | 760 | 165 | 210 | 64 | current | `app/validation-access/**` |
| N4 | Public site + research portfolio | Process | 110 | 335 | 230 | 88 | current | `app/page.tsx`, `app/publications/**`, `app/frameworks/**` |
| N5 | Internal OPS workspace | Process | 430 | 335 | 220 | 88 | current | `app/ops/**` |
| N6 | USCIS / petition review | Process | 740 | 335 | 220 | 88 | current | `app/uscis-review/**`, `app/petition-intelligence-workbench/**` |
| N7 | Architecture + research labs | Process | 1050 | 335 | 220 | 88 | current | `app/architecture-lab/**`, `app/research-lab/**` |
| N8 | Validation network | Process | 1360 | 335 | 220 | 88 | current | `app/validation-*/*` |
| N9 | Evidence intake + parsing routes | Process | 115 | 565 | 230 | 88 | current | `app/api/evidence-upload`, `paper-parse`, `resume-parse` |
| N10 | AI generation routes | Process | 440 | 565 | 220 | 88 | current optional | `app/api/paper-generate`, `resume-generate`, `petition-report-generate` |
| N11 | Export + save routes | Process | 750 | 565 | 220 | 88 | current | `app/api/paper-export`, `resume-export`, `paper-save`, `resume-save` |
| N12 | Governance datasets + UI composition | Process | 1060 | 565 | 240 | 88 | current | `data/`, `components/ops/*`, `components/uscis/*` |
| N13 | Authentication / authorization boundary | Control | 1400 | 565 | 210 | 88 | target/partial | internal-route design and deployment controls |
| N14 | Workspace JSON / evidence files | Data store | 105 | 790 | 220 | 82 | current | `data/`, `evidence/`, `app/public/` |
| N15 | Google Drive evidence storage | External system | 410 | 790 | 220 | 82 | current optional | `lib/googleDriveEvidenceStorage.ts` |
| N16 | OpenAI Responses API | External system | 715 | 790 | 210 | 82 | current optional | `openai` imports and `OPENAI_API_KEY` |
| N17 | ORCID / scholarly identity | External system | 1010 | 790 | 210 | 82 | current | `lib/orcidWorks.ts`, `data/orcid/` |
| N18 | DOCX / PDF / media exports | Artifact | 1310 | 790 | 220 | 82 | current | `docx`, `pdf-lib`, API export routes |
| N19 | Durable governed record store | Data store | 1580 | 790 | 130 | 82 | target | current file-based stores reveal durability gap |

### Connectors

| ID | From.port → To.port | Label | Waypoints | Type |
| --- | --- | --- | --- | --- |
| E1 | N1.S → N4.N | browse | — | primary |
| E2 | N2.S25 → N5.N | operate | — | primary |
| E3 | N2.S75 → N6.N | review | `(578,260) → (850,260)` | primary |
| E4 | N3.S → N8.N | validate | `(865,260) → (1470,260)` | primary |
| E5 | N4.E → N7.W | linked research | `(375,379) → (1015,379)` | primary |
| E6 | N5.S → N9.N | intake command | `(540,490) → (230,490)` | primary |
| E7 | N5.S75 → N10.N | generation request | `(595,490) → (550,490)` | primary |
| E8 | N6.S → N10.N75 | petition synthesis | `(850,490) → (605,490)` | primary |
| E9 | N7.S → N11.N | export | `(1160,490) → (860,490)` | primary |
| E10 | N8.S → N12.N | evidence presentation | `(1470,490) → (1180,490)` | primary |
| E11 | N13.W → N9.E | access policy | `(1365,609) → (380,609)` | control |
| E12 | N9.S25 → N14.N | file writes / reads | `(173,720) → (215,720)` | primary |
| E13 | N9.S75 → N15.N | optional evidence upload | `(288,720) → (520,720)` | primary |
| E14 | N10.S → N16.N | model request | `(550,720) → (820,720)` | primary |
| E15 | N12.S25 → N17.N | publication identity | `(1120,720) → (1115,720)` | primary |
| E16 | N11.S → N18.N | generated artifact | `(860,720) → (1420,720)` | primary |
| E17 | N14.E → N19.W | migrate governed state | `(360,900) → (1545,900)` | feedback |

### Drawing notes

- Use a red dashed boundary around N5, N6, N9–N13 and label it
  `internal/private surfaces — enforcement must be verified`.
- Do not place public users inside that boundary.
- Draw N19 dashed. The current implementation demonstrably writes workspace and
  temporary files; the target store must not be shown as implemented.

## RA-19 — Patent Filing Workbench

**Repository:** `patent-filing-workbench`  
**Badge:** `IMPLEMENTED`  
**Purpose:** Show the governed, version-bound invention-to-filing workflow,
Cloudflare runtime and D1, deterministic/AI-assisted generation, human gates,
and out-of-system Patent Center handoff.

### Containers

| ID | Label | x | y | w | h |
| --- | --- | ---: | ---: | ---: | ---: |
| Z1 | Workspace identity and UI | 60 | 130 | 1680 | 155 |
| Z2 | Governed case workflow | 60 | 310 | 1680 | 270 |
| Z3 | Generation, certification, and handoff | 60 | 605 | 1680 | 185 |
| Z4 | Platform and external boundary | 60 | 815 | 1680 | 125 |

### Nodes

| ID | Label | Role | x | y | w | h | Status | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| P1 | Inventor / named reviewer | Actor | 105 | 175 | 210 | 64 | current | `README.md`, `lib/types.ts` |
| P2 | Workspace identity headers | Control | 405 | 168 | 220 | 76 | current | `app/chatgpt-auth.ts` |
| P3 | Patent Workbench UI | Process | 735 | 168 | 220 | 76 | current | `app/PatentWorkbench.tsx`, `app/page.tsx` |
| P4 | Case API routes | Process | 1060 | 168 | 210 | 76 | current | `app/api/cases/**` |
| P5 | Repository intake | Process | 1370 | 168 | 210 | 76 | current | `app/api/repositories/route.ts`, `lib/repository-intake.ts` |
| P6 | Candidate screening + interview | Process | 105 | 375 | 220 | 82 | current | `lib/candidate-catalog.ts`, case schema |
| P7 | Evidence + disclosure record | Data store | 405 | 375 | 210 | 82 | current | `lib/case-data.ts`, `db/schema.ts` |
| P8 | Prior-art and claim support review | Process | 705 | 375 | 235 | 82 | current | G3 logic in routes and certification |
| P9 | Six-figure drawing review | Process | 1030 | 375 | 220 | 82 | current | G5 logic and `lib/types.ts` |
| P10 | Version / stale-state validator | Control | 1340 | 375 | 230 | 82 | current | `lib/certification.ts` |
| P11 | Gate resolved? | Decision | 1580 | 365 | 130 | 105 | current | `app/api/cases/gates/route.ts` |
| P12 | Deterministic DOCX generator | Process | 120 | 650 | 230 | 82 | current | `lib/specification.ts`, generate route |
| P13 | AI-assisted structured generation | Process | 440 | 650 | 235 | 82 | current optional | generate route, `OPENAI_API_KEY` |
| P14 | Human certification | Human approval | 770 | 650 | 210 | 82 | current | certifications route |
| P15 | Sealed handoff package | Artifact | 1070 | 650 | 210 | 82 | current | handoff route, release templates |
| P16 | Cloudflare D1 case records | Data store | 1370 | 650 | 210 | 82 | current | `.openai/hosting.json`, `db/index.ts` |
| P17 | Cloudflare Sites / Workers | External system | 140 | 842 | 235 | 76 | current | `.openai/hosting.json`, `worker/index.ts` |
| P18 | OpenAI Responses API | External system | 490 | 842 | 220 | 76 | optional | `README.md`, generate route |
| P19 | GitHub organization API | External system | 825 | 842 | 220 | 76 | optional | repositories route |
| P20 | USPTO Patent Center | External system | 1190 | 842 | 220 | 76 | outside system | `README.md` |
| P21 | Signature + payment | Human approval | 1500 | 842 | 180 | 76 | outside system | `README.md` |

### Connectors

| ID | From.port → To.port | Label | Waypoints | Type |
| --- | --- | --- | --- | --- |
| E1 | P1.E → P2.W | identity | — | primary |
| E2 | P2.E → P3.W | user context | — | control |
| E3 | P3.E → P4.W | case command | — | primary |
| E4 | P4.E → P5.W | repository query | — | primary |
| E5 | P4.S → P6.N | create/update case | `(1165,295) → (215,295)` | primary |
| E6 | P6.E → P7.W | disclosure evidence | — | primary |
| E7 | P7.E → P8.W | governed record | — | primary |
| E8 | P8.E → P9.W | claim map | — | primary |
| E9 | P9.E → P10.W | reviewed drawings | — | primary |
| E10 | P10.E → P11.W | version state | — | control |
| E11 | P11.S → P12.N | yes: generate | `(1645,590) → (235,590)` | primary |
| E12 | P11.W75 → P6.S | no: remediate | `(1540,500) → (215,500)` | feedback |
| E13 | P12.E → P14.W25 | deterministic draft | `(385,671) → (735,671)` | human handoff |
| E14 | P13.E → P14.W75 | AI-assisted draft | `(710,712) → (735,712)` | human handoff |
| E15 | P14.E → P15.W | certified version | — | human handoff |
| E16 | P15.E → P16.W | release event | — | primary |
| E17 | P17.N → P3.S | host runtime | `(258,805) → (845,805)` | primary |
| E18 | P13.S → P18.N | structured request | — | primary |
| E19 | P5.S → P19.N | repository metadata | `(1475,300) → (935,300) → (935,805)` | primary |
| E20 | P15.S → P20.N | manual upload | `(1175,805) → (1300,805)` | human handoff |
| E21 | P20.E → P21.W | inventor-controlled | — | human handoff |

### Drawing notes

- Place a heavy amber boundary around P14, P15, P20, and P21 labeled
  `human-controlled professional release`.
- Label the P11 return edge `protected change invalidates prior certification`.
- Keep P20 and P21 outside the application trust boundary.

## RA-13 — Executive Product Showcase

**Repository:** `executive-product-showcase`  
**Badge:** `IMPLEMENTED`  
**Purpose:** Show the intentionally small Cloudflare-hosted showcase and its
optional identity/data bindings without inventing product services.

### Containers

| ID | Label | x | y | w | h |
| --- | --- | ---: | ---: | ---: | ---: |
| Z1 | Request and identity | 60 | 160 | 1680 | 180 |
| Z2 | Site runtime | 60 | 380 | 1680 | 220 |
| Z3 | Optional platform bindings | 60 | 640 | 1680 | 180 |

### Nodes

| ID | Label | Role | x | y | w | h | Status | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| S1 | Public or workspace visitor | Actor | 150 | 220 | 210 | 64 | current | `README.md` |
| S2 | Sites access policy / SIWC | Control | 500 | 212 | 230 | 76 | optional | `app/chatgpt-auth.ts`, `README.md` |
| S3 | Next.js page | Process | 190 | 450 | 220 | 82 | current | `app/page.tsx` |
| S4 | vinext / Vite RSC runtime | Process | 540 | 450 | 230 | 82 | current | `vite.config.ts`, `package.json` |
| S5 | Cloudflare Worker | Process | 900 | 450 | 220 | 82 | current | build/runtime configuration |
| S6 | Static assets | Data store | 1240 | 450 | 210 | 82 | current | `public/` |
| S7 | D1 + Drizzle | Data store | 360 | 700 | 220 | 82 | optional | `db/schema.ts`, `drizzle.config.ts` |
| S8 | R2 object storage | Data store | 750 | 700 | 220 | 82 | optional | `.openai/hosting.json`, `README.md` |
| S9 | Workspace identity headers | External system | 1140 | 700 | 240 | 82 | optional | `README.md` |

### Connectors

| ID | From.port → To.port | Label | Waypoints | Type |
| --- | --- | --- | --- | --- |
| E1 | S1.E → S2.W | optional sign-in | — | control |
| E2 | S1.S → S3.N | page request | `(255,360) → (300,360)` | primary |
| E3 | S2.S → S4.N | identity headers | — | control |
| E4 | S3.E → S4.W | render tree | — | primary |
| E5 | S4.E → S5.W | built worker bundle | — | primary |
| E6 | S5.E → S6.W | asset response | — | primary |
| E7 | S5.S25 → S7.N | optional records | `(955,620) → (470,620)` | primary |
| E8 | S5.S50 → S8.N | optional objects | `(1010,620) → (860,620)` | primary |
| E9 | S9.N → S2.S | authenticated identity | `(1260,620) → (615,620)` | control |

### Drawing notes

- Draw S2, S7, S8, and S9 with dashed outlines and label them `optional`.
- The schema is intentionally empty; do not show business tables.
- This figure documents the hosting/reference shell, not a multi-service product.

## RA-05 — Architecture Diagrams asset pipeline

**Repository:** `architecture-diagrams`  
**Badge:** `CONTENT WORKFLOW`  
**Purpose:** Show how specifications become editable sources, verified exports,
indexed families, and reusable portfolio visuals.

### Containers

| ID | Label | x | y | w | h |
| --- | --- | ---: | ---: | ---: | ---: |
| Z1 | Design inputs | 60 | 160 | 1680 | 160 |
| Z2 | Source and export pipeline | 60 | 360 | 1680 | 230 |
| Z3 | Discovery and reuse | 60 | 630 | 1680 | 200 |

### Nodes

| ID | Label | Role | x | y | w | h | Status | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| D1 | Parent repository evidence | Intake | 110 | 205 | 220 | 76 | current | sibling repositories |
| D2 | Coordinate specification | Artifact | 440 | 205 | 220 | 76 | `specifications/` |
| D3 | Visual standard + QA | Control | 770 | 205 | 220 | 76 | `drawio-coordinate-standard.md` |
| D4 | Diagram author | Actor | 1120 | 205 | 180 | 64 | workflow role |
| D5 | Editable draw.io source | Artifact | 140 | 430 | 220 | 82 | `source-files/` |
| D6 | Geometry / semantic review | Decision | 480 | 420 | 190 | 105 | drawing standard QA |
| D7 | SVG export | Artifact | 790 | 430 | 180 | 82 | `exports/` |
| D8 | PNG export | Artifact | 1035 | 430 | 180 | 82 | `exports/` |
| D9 | PDF export | Artifact | 1280 | 430 | 180 | 82 | `exports/` |
| D10 | Family README | Artifact | 1500 | 430 | 170 | 82 | family directories |
| D11 | Diagram index | Data store | 180 | 695 | 210 | 82 | `evidence/diagram-index.md` |
| D12 | Parent repo / publication | External system | 540 | 695 | 230 | 82 | portfolio repositories |
| D13 | Website / deck / paper reuse | External system | 920 | 695 | 240 | 82 | README purpose |
| D14 | Revision feedback | Process | 1320 | 695 | 210 | 82 | source-first workflow |

### Connectors

| ID | From.port → To.port | Label | Waypoints | Type |
| --- | --- | --- | --- | --- |
| E1 | D1.E → D2.W | architecture evidence | — | primary |
| E2 | D2.E → D3.W | drawing contract | — | control |
| E3 | D3.E → D4.W | constraints | — | control |
| E4 | D4.S → D5.N | author source | `(1210,340) → (250,340)` | human handoff |
| E5 | D5.E → D6.W | review candidate | — | primary |
| E6 | D6.E25 → D7.W | pass | `(705,446) → (755,446)` | primary |
| E7 | D6.E50 → D8.W | pass | `(705,473) → (1000,473)` | primary |
| E8 | D6.E75 → D9.W | pass | `(705,499) → (1245,499)` | primary |
| E9 | D7.E → D10.W25 | catalog export | `(1005,451) → (1465,451)` | primary |
| E10 | D8.E → D10.W50 | catalog export | `(1250,471) → (1465,471)` | primary |
| E11 | D9.E → D10.W75 | catalog export | — | primary |
| E12 | D10.S → D11.N | index metadata | `(1585,620) → (285,620)` | primary |
| E13 | D11.E → D12.W | traceable link | — | primary |
| E14 | D12.E → D13.W | published visual | — | primary |
| E15 | D13.E → D14.W | reuse feedback | — | feedback |
| E16 | D14.N → D5.S | revise source first | `(1425,650) → (250,650)` | feedback |

### Drawing notes

- This is the only content-workflow figure in the runtime file because the
  repository is the production pipeline for the diagrams themselves.
- Label D6 outcomes `pass` and `revise`; route `revise` directly back to D5.

## RA-26 — Cloud Cost-Aware Infrastructure on AWS

**Repository:** `Cloud-Cost-Aware-Infra-AWS`  
**Badge:** `IMPLEMENTED + TARGET`  
**Purpose:** Show the intended Terraform-managed AWS resilience pattern while
making the current repository implementation boundary explicit.

### Containers

| ID | Label | x | y | w | h |
| --- | --- | ---: | ---: | ---: | ---: |
| Z1 | Source control and delivery | 60 | 130 | 1680 | 165 |
| Z2 | Terraform state and environment promotion | 60 | 320 | 1680 | 170 |
| Z3 | AWS workload and resilience target | 60 | 515 | 1680 | 250 |
| Z4 | Operations, FinOps, and recovery target | 60 | 790 | 1680 | 150 |

### Nodes

| ID | Label | Role | x | y | w | h | Status | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| W1 | Engineer / reviewer | Actor | 105 | 180 | 190 | 64 | current | `README.md` |
| W2 | Git repository | Data store | 385 | 172 | 210 | 82 | current | repository content |
| W3 | GitHub Actions CI | Process | 690 | 172 | 210 | 82 | current scaffold | `.github/workflows/blank.yml` |
| W4 | Cost validation gate | Decision | 1000 | 162 | 170 | 105 | target | README feature claim; not present in current workflow |
| W5 | Approved deployment | Human approval | 1280 | 172 | 210 | 82 | target | README setup and CI/CD direction |
| W6 | Terraform modules | Artifact | 120 | 365 | 220 | 82 | target/scaffold | `Repo Structure`, `terraform/modules/` |
| W7 | Development environment | Process | 445 | 365 | 210 | 82 | target/scaffold | `Repo Structure`, `terraform/dev/` |
| W8 | Production environment | Process | 750 | 365 | 210 | 82 | target/scaffold | `Repo Structure`, `terraform/prod/` |
| W9 | S3 state backend | Data store | 1060 | 365 | 190 | 82 | target | README setup instruction |
| W10 | DynamoDB state lock | Data store | 1360 | 365 | 200 | 82 | target | README setup instruction |
| W11 | Route 53 DNS failover | Process | 90 | 590 | 210 | 82 | target | README key features |
| W12 | Primary AWS region | Process | 390 | 565 | 220 | 105 | target | README multi-region and Multi-AZ claims |
| W13 | Multi-AZ EC2 ASG / ECS Fargate | Process | 710 | 565 | 250 | 105 | target | README key features |
| W14 | Standby AWS region | Process | 1060 | 565 | 220 | 105 | target | README region failover option |
| W15 | Auto-recovery action | Process | 1380 | 590 | 210 | 82 | target | README CloudWatch auto-recovery claim |
| W16 | CloudWatch metrics + alarms | Data store | 120 | 825 | 230 | 82 | target | README key features |
| W17 | AWS Budgets + cost tags | Control | 460 | 825 | 220 | 82 | target | README FinOps highlights |
| W18 | Cost Explorer dashboard | Artifact | 785 | 825 | 220 | 82 | target | README FinOps highlights |
| W19 | DR runbook + SLOs | Artifact | 1110 | 825 | 220 | 82 | current/target | `docs/SLOs.md`, `docs/FinOps-strategy.md` from `Repo Structure` |
| W20 | Test + recovery evidence | Artifact | 1430 | 825 | 210 | 82 | target | README DR planning direction |

### Connectors

| ID | From.port → To.port | Label | Waypoints | Type |
| --- | --- | --- | --- | --- |
| E1 | W1.E → W2.W | proposed change | — | primary |
| E2 | W2.E → W3.W | push / pull request | — | primary |
| E3 | W3.E → W4.W | plan + checks | — | primary |
| E4 | W4.E → W5.W | within budget | — | human handoff |
| E5 | W4.S → W2.S | reject / revise | `(1085,290) → (490,290)` | feedback |
| E6 | W5.S → W6.N | approved apply | `(1385,310) → (230,310)` | human handoff |
| E7 | W6.E → W7.W | dev variables | — | primary |
| E8 | W7.E → W8.W | promoted plan | — | primary |
| E9 | W8.E25 → W9.W | remote state | `(995,386) → (1025,386)` | primary |
| E10 | W8.E75 → W10.W | state lock | `(995,426) → (1325,426)` | control |
| E11 | W8.S → W12.N | provision primary | `(855,500) → (500,500)` | primary |
| E12 | W8.S75 → W14.N | provision standby | `(908,500) → (1170,500)` | primary |
| E13 | W11.E → W12.W | healthy route | — | primary |
| E14 | W12.E → W13.W | distribute workload | — | primary |
| E15 | W12.E75 → W14.W25 | replication / standby | `(645,645) → (1025,645)` | primary |
| E16 | W14.E → W15.W | failover recovery | — | primary |
| E17 | W13.S25 → W16.N | metrics | `(773,780) → (235,780)` | primary |
| E18 | W13.S50 → W17.N | tagged usage | `(835,780) → (570,780)` | control |
| E19 | W17.E → W18.W | cost and forecast | — | primary |
| E20 | W16.E → W15.S | alarm action | `(385,920) → (1485,920)` | control |
| E21 | W19.E → W20.W | test criteria | — | control |
| E22 | W20.N → W11.S | validated routing | `(1535,780) → (195,780)` | feedback |

### Drawing notes

- Draw W1–W3 as solid. Draw W4–W20 with dashed outlines unless the corresponding
  Terraform or operational file is verified before drawing.
- Add a red annotation beside W3: `current workflow only checks out code and echoes;
  cost validation and deployment are target capabilities`.
- Use AWS names because the repository explicitly names them. Do not add
  unreferenced services such as ALB, RDS, EKS, or Lambda.

## RA-29 — Ramesh Marella static portfolio and resume repository

**Repository:** `Ramesh-Marella`  
**Badge:** `IMPLEMENTED`  
**Purpose:** Show the static portfolio, embedded MCGR visual, resume source and
downloads, external research links, and browser-only delivery model.

### Containers

| ID | Label | x | y | w | h |
| --- | --- | ---: | ---: | ---: | ---: |
| Z1 | Authoring sources | 60 | 150 | 1680 | 190 |
| Z2 | Static web experience | 60 | 365 | 1680 | 250 |
| Z3 | Delivery and external destinations | 60 | 640 | 1680 | 230 |

### Nodes

| ID | Label | Role | x | y | w | h | Status | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| R1 | Profile and career evidence | Intake | 105 | 205 | 220 | 82 | current | `README.md`, `Profile-CV.html` |
| R2 | Portfolio HTML source | Artifact | 430 | 205 | 210 | 82 | current | `index.html` |
| R3 | Embedded styles + responsive layout | Artifact | 745 | 205 | 230 | 82 | current | inline CSS in `index.html` |
| R4 | Profile image + media | Data store | 1080 | 205 | 210 | 82 | current | `Profile-CV.png` and linked assets |
| R5 | Resume HTML artifact | Artifact | 1390 | 205 | 210 | 82 | current | `README.md`, `Profile-CV.html` |
| R6 | Hero + navigation | Process | 110 | 440 | 190 | 82 | current | `index.html` |
| R7 | MCGR framework section | Process | 390 | 440 | 210 | 82 | current | embedded SVG in `index.html` |
| R8 | Impact + expertise | Process | 690 | 440 | 210 | 82 | current | `index.html` |
| R9 | Publications + activities | Process | 990 | 440 | 220 | 82 | current | `index.html` |
| R10 | Contact links | Process | 1310 | 440 | 190 | 82 | current | mailto, LinkedIn, GitHub links |
| R11 | Browser / static host | External system | 110 | 710 | 220 | 82 | current | static HTML architecture |
| R12 | GitHub repositories / wiki | External system | 430 | 710 | 230 | 82 | current | links in `index.html` |
| R13 | Publication PDFs / sources | Artifact | 760 | 710 | 220 | 82 | placeholder/current content links |
| R14 | LinkedIn + email | External system | 1090 | 710 | 210 | 82 | contact section |
| R15 | Resume viewing / printing | External system | 1400 | 710 | 210 | 82 | `README.md`, `Profile-CV.html` |

### Connectors

| ID | From.port → To.port | Label | Waypoints | Type |
| --- | --- | --- | --- | --- |
| E1 | R1.E → R2.W | curated narrative | — | primary |
| E2 | R2.E → R3.W | presentation rules | — | primary |
| E3 | R3.E → R4.W | referenced media | — | primary |
| E4 | R1.E75 → R5.W | resume content | `(360,280) → (1355,280)` | primary |
| E5 | R2.S → R6.N | render | `(535,360) → (205,360)` | primary |
| E6–E9 | R6→R7→R8→R9→R10 | in-page navigation / reader journey | none | primary |
| E10 | R11.N → R6.S | serve static page | `(220,630) → (205,630)` | primary |
| E11 | R7.S → R12.N | framework links | `(495,630) → (545,630)` | primary |
| E12 | R9.S → R13.N | publication links | `(1100,630) → (870,630)` | primary |
| E13 | R10.S → R14.N | contact action | `(1405,630) → (1195,630)` | human handoff |
| E14 | R5.S → R15.N | view / print resume | — | primary |

### Drawing notes

- Do not show an application server, database, analytics service, or form backend.
- Mark placeholder publication links with an amber annotation if they remain `#`.
- Put the embedded MCGR SVG inside R7 as a small four-layer thumbnail.

## RA-30 — ACA finance-practice static website

**Repository:** `ACA-app`  
**Badge:** `IMPLEMENTED`  
**Purpose:** Show the GitHub Pages static delivery model, browser interactions,
downloadable resume, and current client-only consultation form behavior.

### Containers

| ID | Label | x | y | w | h |
| --- | --- | ---: | ---: | ---: | ---: |
| Z1 | Static source and assets | 60 | 145 | 1680 | 190 |
| Z2 | Browser experience | 60 | 360 | 1680 | 275 |
| Z3 | Hosting and user outcomes | 60 | 660 | 1680 | 215 |

### Nodes

| ID | Label | Role | x | y | w | h | Status | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| A1 | `index.html` content + SEO | Artifact | 100 | 200 | 220 | 82 | current | `index.html` |
| A2 | Responsive visual system | Artifact | 420 | 200 | 210 | 82 | current | `styles.css` |
| A3 | Browser interaction logic | Process | 720 | 200 | 220 | 82 | current | `script.js` |
| A4 | Images + profile assets | Data store | 1040 | 200 | 210 | 82 | current | `assets/*` references |
| A5 | Downloadable resume PDF | Artifact | 1360 | 200 | 210 | 82 | current | `assets/ramakanth-ponnapalli-resume.pdf` |
| A6 | Hero + service navigation | Process | 100 | 430 | 220 | 82 | current | `index.html` |
| A7 | Advisory pathway selector | Process | 410 | 430 | 220 | 82 | current | `script.js` pathway content |
| A8 | Profile + engagement content | Process | 720 | 430 | 220 | 82 | current | `index.html` |
| A9 | Consultation form | Process | 1030 | 430 | 210 | 82 | current | `index.html` |
| A10 | Submission received state | Artifact | 1330 | 430 | 220 | 82 | current/browser-only | `script.js` submit handler |
| A11 | GitHub Pages | External system | 120 | 720 | 220 | 82 | current | `README.md` |
| A12 | Site visitor | Actor | 450 | 720 | 190 | 64 | current | public website |
| A13 | Resume download | External system | 745 | 720 | 200 | 82 | current | download links |
| A14 | Email / phone contact | External system | 1045 | 720 | 210 | 82 | current | contact links |
| A15 | Lead delivery backend | Data store | 1370 | 720 | 210 | 82 | target | absent from current implementation |

### Connectors

| ID | From.port → To.port | Label | Waypoints | Type |
| --- | --- | --- | --- | --- |
| E1 | A1.E → A2.W | styles | — | primary |
| E2 | A2.E → A3.W | interactive DOM | — | primary |
| E3 | A1.E75 → A4.W | media references | `(355,270) → (1005,270)` | primary |
| E4 | A1.E25 → A5.W | download reference | `(355,215) → (1325,215)` | primary |
| E5 | A1.S → A6.N | render content | `(210,350) → (210,350)` | primary |
| E6 | A3.S25 → A7.N | pathway selection | `(775,350) → (520,350)` | primary |
| E7 | A6.E → A7.W | explore services | — | primary |
| E8 | A7.E → A8.W | selected advisory track | — | primary |
| E9 | A8.E → A9.W | consultation intent | — | primary |
| E10 | A9.E → A10.W | prevent default + change label | — | primary |
| E11 | A11.N → A6.S | serve files | `(230,650) → (210,650)` | primary |
| E12 | A12.N → A6.S75 | browse / interact | `(545,650) → (265,650)` | primary |
| E13 | A5.S → A13.N | download | `(1465,650) → (845,650)` | primary |
| E14 | A9.S → A14.N | direct contact links | `(1135,650) → (1150,650)` | human handoff |
| E15 | A10.S → A15.N | future lead persistence | `(1440,650) → (1475,650)` | feedback |

### Drawing notes

- Draw A15 dashed and label it `target`; the current form prevents submission
  and only changes the button text to `Request Received`.
- Put an amber annotation between A9 and A10: `no network request, email, or storage`.
- Keep GitHub Pages outside the source container and inside the delivery zone.

## RA-31 — Personal executive website delivery architecture

**Repository:** `personal-website-app`  
**Badge:** `IMPLEMENTED + TARGET`  
**Purpose:** Show the static site bundle, current GitHub Pages DNS path, intended
Vercel production path, alternate Netlify configuration, headers, redirects,
downloads, and external contacts.

### Containers

| ID | Label | x | y | w | h |
| --- | --- | ---: | ---: | ---: | ---: |
| Z1 | Static site bundle | 60 | 135 | 1680 | 180 |
| Z2 | Edge hosting and domain routing | 60 | 340 | 1680 | 250 |
| Z3 | Browser experience and destinations | 60 | 615 | 1680 | 270 |

### Nodes

| ID | Label | Role | x | y | w | h | Status | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| P1 | HTML + SEO metadata | Artifact | 90 | 185 | 210 | 82 | current | `index.html` |
| P2 | Responsive CSS | Artifact | 390 | 185 | 190 | 82 | current | `styles.css` |
| P3 | Navigation + footer JS | Process | 680 | 185 | 210 | 82 | current | `script.js` |
| P4 | Hero + profile images | Data store | 985 | 185 | 210 | 82 | current | `assets/*` |
| P5 | Resume PDFs | Artifact | 1290 | 185 | 190 | 82 | current | `downloads/*` |
| P6 | Custom domain DNS | External system | 95 | 420 | 210 | 82 | current/transition | `README.md` |
| P7 | GitHub Pages endpoint | External system | 390 | 420 | 210 | 82 | current DNS | `README.md`, `CNAME` |
| P8 | Vercel static deployment | External system | 690 | 420 | 220 | 82 | implemented target | `README.md`, `vercel.json` |
| P9 | Netlify static deployment | External system | 1010 | 420 | 220 | 82 | alternate | `netlify.toml` |
| P10 | Security headers | Control | 1320 | 405 | 190 | 105 | configured | `vercel.json`, `netlify.toml` |
| P11 | Apex canonical redirect | Control | 1550 | 420 | 150 | 82 | configured | `vercel.json`, `netlify.toml` |
| P12 | Site visitor / browser | Actor | 105 | 690 | 200 | 64 | current | public site |
| P13 | Executive profile experience | Process | 390 | 680 | 230 | 82 | current | `index.html` |
| P14 | Resume download | External system | 715 | 680 | 210 | 82 | current | `index.html`, `downloads/*` |
| P15 | Email / phone / LinkedIn | External system | 1020 | 680 | 220 | 82 | current | `index.html` |
| P16 | Research / authority content | Artifact | 1335 | 680 | 220 | 82 | current | `index.html` |
| P17 | DNS verification + cutover | Human approval | 520 | 810 | 230 | 82 | target action | README DNS instructions |
| P18 | Static access logs / analytics | Data store | 940 | 810 | 230 | 82 | unspecified | not evidenced |

### Connectors

| ID | From.port → To.port | Label | Waypoints | Type |
| --- | --- | --- | --- | --- |
| E1 | P1.E → P2.W | styling | — | primary |
| E2 | P2.E → P3.W | interactive DOM | — | primary |
| E3 | P1.E75 → P4.W | image references | `(335,255) → (950,255)` | primary |
| E4 | P1.E25 → P5.W | download references | `(335,200) → (1255,200)` | primary |
| E5 | P6.E → P7.W | current DNS | — | primary |
| E6 | P6.E75 → P8.W | intended DNS | `(340,475) → (655,475)` | feedback |
| E7 | P8.E → P10.W25 | response headers | `(945,441) → (1285,441)` | control |
| E8 | P9.E → P10.W75 | response headers | `(1265,481) → (1285,481)` | control |
| E9 | P10.E → P11.W | canonical host policy | — | control |
| E10 | P7.S → P13.N25 | current static response | `(495,610) → (448,610)` | primary |
| E11 | P8.S → P13.N75 | target static response | `(800,610) → (563,610)` | primary |
| E12 | P12.E → P13.W | browse | — | primary |
| E13 | P13.E → P14.W | download action | — | primary |
| E14 | P13.E75 → P15.W | contact action | `(655,745) → (985,745)` | human handoff |
| E15 | P13.E25 → P16.W | read authority content | `(655,700) → (1300,700)` | primary |
| E16 | P17.N → P6.S | DNS change approval | `(635,785) → (200,785)` | human handoff |
| E17 | P13.S → P18.N | future telemetry | `(505,785) → (1055,785)` | feedback |

### Drawing notes

- Use a solid edge from P6 to P7 labeled `current DNS` and a dashed edge from P6
  to P8 labeled `planned cutover`.
- Draw P9 as `alternate configuration`, not as simultaneously active production.
- Draw P18 dashed and label it `not specified`; do not imply an analytics vendor.
- Place header values inside P10: `DENY`, `nosniff`,
  `strict-origin-when-cross-origin`.
