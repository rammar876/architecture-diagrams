# Portfolio and Content Repository Reference Architectures

These figures use the standard `1600 × 900` canvas unless noted otherwise.

## RA-01 — MCGR Framework ecosystem and delivery architecture

**Repository:** `MCGR-Framework`  
**Badge:** `IMPLEMENTED + TARGET`  
**Canvas:** `1800 × 1100`  
**Purpose:** Show MCGR as the portfolio hub, the seven governance dimensions,
the executable starter kit, public site, knowledge assets, and related repositories.

### Containers

| ID | Label | x | y | w | h |
| --- | --- | ---: | ---: | ---: | ---: |
| Z1 | Audience and entry points | 60 | 130 | 1680 | 125 |
| Z2 | MCGR experience and executable assets | 60 | 280 | 1680 | 180 |
| Z3 | Unified governance operating model | 60 | 485 | 1680 | 235 |
| Z4 | Ecosystem repositories and evidence | 60 | 745 | 1680 | 195 |

### Nodes

| ID | Label | Role | x | y | w | h | Status | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| M1 | Executive / architect / operator | Actor | 120 | 165 | 230 | 64 | current | `README.md` |
| M2 | Public MCGR site | Process | 120 | 330 | 220 | 82 | current | `app/mcgr-framework/**` |
| M3 | Framework documentation | Artifact | 430 | 330 | 220 | 82 | current | `docs/*` |
| M4 | Enterprise starter kit assessor | Process | 740 | 330 | 240 | 82 | current | `starter-kit/mcgr-enterprise-starter-kit` |
| M5 | JSON remediation report | Artifact | 1080 | 330 | 220 | 82 | current | starter-kit output contract |
| M6 | Publication / research assets | Artifact | 1390 | 330 | 220 | 82 | current | `publications/`, `paper/`, `evidence/` |
| M7 | Governance | Control | 90 | 555 | 190 | 76 | current | `docs/governance-model.md` |
| M8 | Reliability | Process | 315 | 555 | 190 | 76 | current | `models/*`, `scorecards/*` |
| M9 | Resilience | Process | 540 | 555 | 190 | 76 | current | DR alignment docs |
| M10 | FinOps | Process | 765 | 555 | 190 | 76 | current | FinOps integration docs |
| M11 | Observability | Process | 990 | 555 | 190 | 76 | current | observability docs |
| M12 | Compliance | Control | 1215 | 555 | 190 | 76 | current | compliance alignment |
| M13 | Executive governance | Human approval | 1440 | 555 | 190 | 76 | current | maturity and roadmaps |
| M14 | Core framework repositories | External system | 110 | 800 | 250 | 82 | current | README ecosystem map |
| M15 | Applied operating repositories | External system | 455 | 800 | 260 | 82 | current | README ecosystem map |
| M16 | Supporting knowledge repositories | External system | 810 | 800 | 275 | 82 | current | README ecosystem map |
| M17 | Architecture diagrams | External system | 1180 | 800 | 220 | 82 | current | sibling repository |
| M18 | Website / paper / advisory reuse | External system | 1490 | 800 | 200 | 82 | current | README purpose |

### Connectors

| ID | From.port → To.port | Label | Waypoints | Type |
| --- | --- | --- | --- | --- |
| E1 | M1.S → M2.N | explore framework | — | primary |
| E2 | M2.E → M3.W | linked guidance | — | primary |
| E3 | M2.E75 → M4.W | download / run | `(375,395) → (705,395)` | primary |
| E4 | M4.E → M5.W | assessment results | — | primary |
| E5 | M3.E → M6.W25 | research narrative | `(685,351) → (1355,351)` | primary |
| E6 | M5.E → M6.W75 | outcome evidence | `(1335,391) → (1355,391)` | primary |
| E7–E13 | M3.S → M7–M13.N | framework definitions; use bus at `y=500` | control |
| E14 | M7.S → M14.N25 | core model | `(185,735) → (173,735)` | primary |
| E15 | M8.S → M14.N50 | core model | `(410,735) → (235,735)` | primary |
| E16 | M9.S → M14.N75 | core model | `(635,735) → (298,735)` | primary |
| E17 | M10.S → M15.N25 | applied model | `(860,735) → (520,735)` | primary |
| E18 | M11.S → M15.N75 | applied model | `(1085,735) → (650,735)` | primary |
| E19 | M12.S → M16.N25 | knowledge / controls | `(1310,735) → (879,735)` | primary |
| E20 | M13.S → M16.N75 | executive knowledge | `(1535,735) → (1016,735)` | primary |
| E21 | M14.E → M17.W25 | visual sources | `(395,821) → (1145,821)` | primary |
| E22 | M15.E → M17.W50 | visual sources | `(750,841) → (1145,841)` | primary |
| E23 | M16.E → M17.W75 | visual sources | `(1120,861) → (1145,861)` | primary |
| E24 | M17.E → M18.W | published assets | — | primary |
| E25 | M18.N → M13.S | executive feedback | `(1590,740) → (1535,740)` | feedback |

### Drawing notes

- Use a subtle bracket above M7–M13 labeled `one enterprise model`.
- M14 contains the seven core framework repo names as a node detail, not seven
  separate boxes; M15 and M16 follow the same approach to avoid a 20-box map.
- Do not depict the starter kit as connected to live cloud accounts unless its
  implementation proves such connectors; label its input `enterprise inventory`.

## RA-09 — Cloud Transformation Case Studies evidence pipeline

**Repository:** `cloud-transformation-case-studies`  
**Badge:** `CONTENT WORKFLOW`  
**Purpose:** Turn a transformation event into a verified, metrics-grounded,
publicly reusable case study.

### Nodes

| ID | Label | Role | x | y | w | h | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| C1 | Transformation event | Intake | 70 | 355 | 180 | 80 | `case-studies/*` |
| C2 | Before-state baseline | Artifact | 285 | 355 | 180 | 80 | `docs/case-study-methodology.md` |
| C3 | Action + decision narrative | Process | 500 | 355 | 190 | 80 | `docs/executive-storytelling-framework.md` |
| C4 | Evidence check | Decision | 725 | 345 | 165 | 100 | `evidence/evidence-index.md` |
| C5 | Metric validation | Process | 930 | 355 | 180 | 80 | `metrics/impact-metrics-catalog.md` |
| C6 | Published case study | Artifact | 1145 | 355 | 180 | 80 | `case-studies/*` |
| C7 | Portfolio / MCGR reuse | External system | 1360 | 355 | 170 | 80 | `README.md` |
| C8 | Case registry | Data store | 330 | 180 | 210 | 76 | `metrics/transformation-case-registry.md` |
| C9 | Business-value mapping | Data store | 720 | 180 | 220 | 76 | `metrics/business-value-mapping.md` |
| C10 | Template + editorial control | Control | 1080 | 600 | 260 | 82 | `templates/*` |

### Connectors

| ID | From → To | Label / route | Type |
| --- | --- | --- | --- |
| E1–E6 | C1→C2→C3→C4→C5→C6→C7 | event, baseline, narrative, evidence, verified metrics, publish | primary |
| E7 | C8.S → C2.N | registered context | control |
| E8 | C9.S → C5.N | outcome model | control |
| E9 | C10.N → C3.S | editorial structure via `(1210,570) → (595,570)` | control |
| E10 | C4.S → C3.S | insufficient evidence; route `(808,520) → (595,520)` | feedback |
| E11 | C7.S → C8.S | reuse feedback; route `(1445,520) → (435,520) → (435,275)` | feedback |

### Drawing notes

- Give C4 two visibly labeled outputs: `sufficient` to C5 and `rework` to C3.
- Put a callout at C5: `metric + source + time period + attribution`.

## RA-14 — Executive Technology Roadmaps

**Repository:** `executive-technology-roadmaps`  
**Badge:** `CONTENT WORKFLOW`  
**Purpose:** Convert maturity evidence and strategic outcomes into sequenced,
funded, governed technology transformation roadmaps.

### Nodes

| ID | Label | Role | x | y | w | h | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| R1 | Strategy + business outcomes | Intake | 70 | 355 | 180 | 80 | `docs/transformation-strategy.md` |
| R2 | Current maturity assessment | Process | 285 | 355 | 180 | 80 | `maturity-model/transformation-maturity-model.md` |
| R3 | Align capabilities + outcomes | Process | 500 | 355 | 190 | 80 | `transformation-models/business-technology-alignment.md` |
| R4 | Prioritize initiatives | Decision | 725 | 345 | 165 | 100 | `docs/executive-governance.md` |
| R5 | Sequence roadmap horizons | Process | 930 | 355 | 190 | 80 | `roadmaps/executive-roadmap-sequence.md` |
| R6 | Fund + execute | Human approval | 1160 | 355 | 180 | 80 | `templates/transformation-plan-template.md` |
| R7 | Quarterly maturity review | Process | 1380 | 355 | 150 | 80 | `templates/quarterly-maturity-review.md` |
| R8 | Domain roadmaps | Data store | 300 | 180 | 250 | 76 | `roadmaps/*` |
| R9 | Governance-driven transformation | Control | 700 | 180 | 260 | 76 | `transformation-models/governance-driven-transformation.md` |
| R10 | Executive roadmap artifact | Artifact | 1080 | 600 | 250 | 82 | `templates/executive-roadmap-template.md` |

### Connectors

| ID | From → To | Label / route | Type |
| --- | --- | --- | --- |
| E1–E6 | R1→R2→R3→R4→R5→R6→R7 | outcomes, baseline, gaps, priority, waves, funded work | primary |
| E7 | R8.S → R3.N | domain initiatives | control |
| E8 | R9.S → R4.N | decision principles | control |
| E9 | R5.S → R10.N | sequenced plan via `(1025,540) → (1205,540)` | primary |
| E10 | R6.S → R10.N | funding / owner | human handoff |
| E11 | R7.S → R2.S | refresh maturity via `(1455,520) → (375,520)` | feedback |

### Drawing notes

- Label roadmap horizons inside R5: `Now (0–90d) / Next (3–12m) / Later (12m+)`.
- Use amber edge labels from R4: `value`, `risk`, `dependency`, `capacity`.

## RA-18 — Papers and Publications research pipeline

**Repository:** `papers-and-publications`  
**Badge:** `CONTENT WORKFLOW`  
**Purpose:** Trace a research topic through abstract, draft, citation assets,
submission, publication, and reuse while preserving a publication registry.

### Nodes

| ID | Label | Role | x | y | w | h | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| P1 | Research topic + evidence | Intake | 70 | 355 | 180 | 80 | `evidence/research-pipeline.md` |
| P2 | Abstract | Artifact | 285 | 355 | 180 | 80 | `abstracts/research-abstracts.md` |
| P3 | Paper draft | Artifact | 500 | 355 | 180 | 80 | `latex/`, `ieee-style/` |
| P4 | Citation + figure assets | Artifact | 715 | 355 | 180 | 80 | `references/bibliography.md`, `diagrams/` |
| P5 | Submission review | Decision | 930 | 345 | 165 | 100 | `conference-submissions/` |
| P6 | SSRN / conference publication | External system | 1145 | 355 | 190 | 80 | `ssrn/`, `conference-submissions/` |
| P7 | Website / portfolio reuse | External system | 1380 | 355 | 150 | 80 | `README.md` |
| P8 | Publication registry | Data store | 330 | 180 | 220 | 76 | `evidence/publication-registry.md` |
| P9 | PDF export archive | Data store | 720 | 180 | 210 | 76 | `pdfs/` |
| P10 | Research pipeline backlog | Data store | 1080 | 600 | 250 | 82 | `evidence/research-pipeline.md` |

### Connectors

| ID | From → To | Label / route | Type |
| --- | --- | --- | --- |
| E1–E6 | P1→P2→P3→P4→P5→P6→P7 | topic, scope, manuscript, submission package, accepted work, published link | primary |
| E7 | P8.S → P2.N | metadata / status | control |
| E8 | P9.S → P5.N | final export | control |
| E9 | P5.S → P3.S | revise; route `(1013,520) → (590,520)` | feedback |
| E10 | P6.S → P8.S | publication record; route `(1240,520) → (440,520) → (440,275)` | primary |
| E11 | P7.S → P10.N | future research / reuse signal via `(1455,540) → (1205,540)` | feedback |

### Drawing notes

- Label P5 outputs `revise`, `submit`, and `archive`.
- Keep publisher/conference logos out of the master figure; use text so the
  visual remains reusable across publication venues.
