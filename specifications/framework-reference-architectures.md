# Framework Repository Reference Architectures

These are `1600 × 900` reference-model figures. They describe governed operating
flows, not deployed microservices. Solid nodes mean the capability is defined by
the repository; they do not claim a running service.

## RA-03 — AI-Driven Observability Framework

**Repository:** `ai-driven-observability-framework`  
**Badge:** `REFERENCE MODEL`  
**Purpose:** Turn multi-cloud telemetry into explainable, thresholded action and
incident learning.

### Nodes

| ID | Label | Role | x | y | w | h | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| O1 | Service + business telemetry | Intake | 70 | 355 | 180 | 80 | `docs/observability-architecture.md` |
| O2 | Normalize + enrich | Process | 285 | 355 | 180 | 80 | `docs/framework-overview.md` |
| O3 | Correlate signals | Process | 500 | 355 | 180 | 80 | `models/reliability-signals.md` |
| O4 | Anomaly + predictive model | Process | 715 | 355 | 180 | 80 | `docs/ai-anomaly-detection-model.md` |
| O5 | Action threshold | Decision | 930 | 345 | 165 | 100 | `models/predictive-signal-map.md` |
| O6 | Route + respond | Process | 1145 | 355 | 180 | 80 | `docs/sre-integration.md` |
| O7 | Learn + recalibrate | Process | 1360 | 355 | 170 | 80 | `templates/incident-learning-template.md` |
| O8 | Signal ownership + quality | Control | 300 | 185 | 210 | 76 | `templates/observability-assessment.md` |
| O9 | SLO / SLI context | Data store | 670 | 185 | 200 | 76 | `templates/slo-sli-template.md` |
| O10 | Reliability / FinOps review | Artifact | 1100 | 600 | 240 | 82 | `docs/financial-platform-use-case.md`, `evidence/impact-metrics.md` |

### Connectors

| ID | From → To | Label | Waypoints | Type |
| --- | --- | --- | --- | --- |
| E1–E6 | O1→O2→O3→O4→O5→O6→O7 | telemetry → normalized signals → correlated context → risk score → decision → action | none | primary |
| E7 | O8.S → O2.N | quality rules | `(405,300) → (375,300)` | control |
| E8 | O9.S → O4.N | objective context | — | control |
| E9 | O7.S → O10.N | outcome evidence | `(1445,540) → (1220,540)` | primary |
| E10 | O10.W → O8.S | review findings | `(1070,690) → (405,690) → (405,275)` | feedback |

### Placement notes

- Add a transparent zone `Signal pipeline` at `x=50,y=315,w=1500,h=165`.
- Add `Governance context` at `x=260,y=150,w=650,h=145`.
- Add `Operational evidence` at `x=1060,y=560,w=330,h=155`.

## RA-04 — AI Governance Framework

**Repository:** `ai-governance-framework`  
**Badge:** `REFERENCE MODEL`  
**Purpose:** Make AI use-case intake, risk classification, control review,
approval, monitoring, and reassessment traceable.

### Nodes

| ID | Label | Role | x | y | w | h | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| G1 | AI use-case intake | Intake | 70 | 355 | 180 | 80 | `templates/ai-use-case-review-template.md` |
| G2 | Risk classification | Decision | 285 | 345 | 165 | 100 | `risk-controls/use-case-review-map.md` |
| G3 | Data + privacy review | Control | 500 | 355 | 180 | 80 | `docs/data-security-and-privacy.md` |
| G4 | Model + responsible AI review | Control | 715 | 355 | 190 | 80 | `docs/model-risk-management.md`, `responsible-ai-controls.md` |
| G5 | Governance approval | Human approval | 950 | 355 | 180 | 80 | `governance-models/ai-governance-board.md` |
| G6 | Deploy with conditions | Process | 1170 | 355 | 180 | 80 | `docs/ai-governance-operating-model.md` |
| G7 | Monitor + reassess | Process | 1380 | 355 | 150 | 80 | `governance-models/ai-review-workflow.md` |
| G8 | Control matrix | Data store | 330 | 180 | 200 | 76 | `risk-controls/ai-control-matrix.md` |
| G9 | Model risk register | Data store | 700 | 180 | 200 | 76 | `risk-controls/model-risk-register.md` |
| G10 | Decision + evidence log | Artifact | 1070 | 600 | 240 | 82 | operating model and templates |

### Connectors

| ID | From → To | Label / route | Type |
| --- | --- | --- | --- |
| E1–E6 | G1→G2→G3→G4→G5→G6→G7 | intake, class, evidence, findings, decision, conditions | primary |
| E7 | G8.S → G3.N | required controls | control |
| E8 | G9.S → G4.N | known risks | control |
| E9 | G5.S → G10.N | approval / exception record via `(1040,540) → (1190,540)` | human handoff |
| E10 | G7.S → G10.N | monitoring evidence via `(1455,560) → (1190,560)` | primary |
| E11 | G7.W → G2.S | material change; route `(1340,500) → (368,500)` | feedback |

### Placement notes

- Put `reject`, `revise`, and `approve with conditions` as small edge labels
  around G5; only `approve` continues to G6.
- Add a red dashed boundary `governed AI lifecycle` at `x=260,y=315,w=1290,h=170`.

## RA-06 — Cloud FinOps Governance

**Repository:** `cloud-finops-governance`  
**Badge:** `REFERENCE MODEL`  
**Purpose:** Connect cost visibility and ownership to forecast decisions,
optimization, validated savings, and executive accountability.

### Nodes

| ID | Label | Role | x | y | w | h | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| F1 | Billing + usage data | Intake | 70 | 355 | 180 | 80 | `docs/cloud-cost-governance.md` |
| F2 | Normalize + allocate | Process | 285 | 355 | 180 | 80 | `models/tagging-governance-model.md` |
| F3 | Assign cost owner | Process | 500 | 355 | 180 | 80 | `docs/finops-operating-model.md` |
| F4 | Forecast + unit economics | Process | 715 | 355 | 190 | 80 | `models/unit-economics-model.md` |
| F5 | Prioritize optimization | Decision | 950 | 345 | 165 | 100 | `models/cost-optimization-model.md` |
| F6 | Execute rightsizing / commitment | Process | 1160 | 355 | 190 | 80 | `docs/rightsizing-strategy.md`, `reserved-instance-model.md` |
| F7 | Validate savings + report | Process | 1390 | 355 | 140 | 80 | `docs/executive-cost-reporting.md` |
| F8 | Tagging + allocation policy | Control | 330 | 180 | 220 | 76 | `models/tagging-governance-model.md` |
| F9 | Budget / risk guardrails | Control | 730 | 180 | 210 | 76 | `docs/finops-review-cycle.md` |
| F10 | Executive cost dashboard | Artifact | 1080 | 600 | 240 | 82 | `dashboards/finops-kpi-dashboard.md` |

### Connectors

| ID | From → To | Label / route | Type |
| --- | --- | --- | --- |
| E1–E6 | F1→F2→F3→F4→F5→F6→F7 | usage, allocated cost, owner, forecast, approved action, realized savings | primary |
| E7 | F8.S → F2.N | allocation rules | control |
| E8 | F9.S → F5.N | decision guardrails | control |
| E9 | F7.S → F10.N | validated KPI via `(1460,540) → (1200,540)` | primary |
| E10 | F10.W → F4.S | revised targets via `(1050,690) → (810,690) → (810,455)` | feedback |

## RA-07 — Cloud Governance Assessment Toolkit

**Repository:** `cloud-governance-assessment-toolkit`  
**Badge:** `REFERENCE MODEL`  
**Purpose:** Turn scoped evidence and questionnaires into validated scores,
executive findings, remediation, and reassessment.

### Nodes

| ID | Label | Role | x | y | w | h | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| T1 | Assessment scope | Intake | 70 | 355 | 180 | 80 | `docs/assessment-plan.md` |
| T2 | Questionnaire + evidence | Process | 285 | 355 | 180 | 80 | `questionnaires/*`, `checklists/*` |
| T3 | Domain scoring | Process | 500 | 355 | 180 | 80 | `docs/scoring-model.md` |
| T4 | Findings validation | Human approval | 715 | 355 | 180 | 80 | `docs/assessment-methodology.md` |
| T5 | Materiality + priority | Decision | 930 | 345 | 165 | 100 | `scorecards/governance-risk-scorecard.md` |
| T6 | Executive report | Artifact | 1145 | 355 | 180 | 80 | `docs/executive-reporting.md` |
| T7 | Remediate + reassess | Process | 1360 | 355 | 170 | 80 | `templates/remediation-roadmap-template.md` |
| T8 | Maturity model | Data store | 330 | 180 | 200 | 76 | `maturity-model/governance-maturity-model.md` |
| T9 | Scorecards | Data store | 710 | 180 | 200 | 76 | `scorecards/*` |
| T10 | Assessment dashboard | Artifact | 1080 | 600 | 240 | 82 | `dashboards/assessment-dashboard.md` |

### Connectors

| ID | From → To | Label / route | Type |
| --- | --- | --- | --- |
| E1–E6 | T1→T2→T3→T4→T5→T6→T7 | scope, evidence, score, validated findings, priorities, roadmap | primary |
| E7 | T8.S → T3.N | maturity criteria | control |
| E8 | T9.S → T4.N | scoring evidence | control |
| E9 | T6.S → T10.N | report metrics via `(1235,540) → (1200,540)` | primary |
| E10 | T7.S → T1.S | reassessment; route `(1445,520) → (160,520)` | feedback |

## RA-08 — Cloud Risk and Compliance Controls

**Repository:** `cloud-risk-compliance-controls`  
**Badge:** `REFERENCE MODEL`  
**Purpose:** Trace policy intent through control ownership and evidence to
review, exception handling, and risk closure.

### Nodes

| ID | Label | Role | x | y | w | h | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| C1 | Regulatory + policy intent | Intake | 70 | 355 | 180 | 80 | `docs/compliance-alignment.md` |
| C2 | Control design | Control | 285 | 355 | 180 | 80 | `control-matrix/cloud-control-matrix.md` |
| C3 | Ownership assignment | Process | 500 | 355 | 180 | 80 | `governance-models/control-ownership-model.md` |
| C4 | Implement + collect evidence | Process | 715 | 355 | 190 | 80 | `templates/audit-evidence-template.md` |
| C5 | Control effective? | Decision | 950 | 345 | 165 | 100 | `templates/control-review-template.md` |
| C6 | Exception / remediation | Process | 1160 | 355 | 190 | 80 | `risk-registers/*` |
| C7 | Risk closure + audit readiness | Artifact | 1390 | 355 | 140 | 80 | `audit-readiness/*` |
| C8 | Zero Trust + security principles | Control | 320 | 180 | 230 | 76 | `docs/zero-trust-controls.md` |
| C9 | Cross-framework mapping | Data store | 720 | 180 | 230 | 76 | `control-matrix/hipaa-soc2-fedramp-alignment.md` |
| C10 | Risk / compliance register | Data store | 1070 | 600 | 250 | 82 | `risk-registers/*` |

### Connectors

| ID | From → To | Label / route | Type |
| --- | --- | --- | --- |
| E1–E6 | C1→C2→C3→C4→C5→C6→C7 | requirement, control, accountable owner, evidence, finding, treatment | primary |
| E7 | C8.S → C2.N | security baseline | control |
| E8 | C9.S → C4.N | required evidence | control |
| E9 | C5.S → C10.N | ineffective / exception via `(1033,540) → (1195,540)` | control |
| E10 | C6.S → C10.N | remediation state | primary |
| E11 | C10.W → C2.S | control update via `(1040,690) → (375,690) → (375,455)` | feedback |

## RA-10 — Disaster Recovery Governance Framework

**Repository:** `dr-governance-framework`  
**Badge:** `REFERENCE MODEL`  
**Purpose:** Govern recovery criticality, tiering, readiness, approval, testing,
failover/failback, and lessons learned.

### Nodes

| ID | Label | Role | x | y | w | h | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| R1 | Application + business impact | Intake | 70 | 355 | 180 | 80 | `recovery-models/application-criticality-model.md` |
| R2 | Criticality + recovery tier | Decision | 285 | 345 | 165 | 100 | `recovery-models/recovery-tier-model.md` |
| R3 | Set RTO / RPO | Process | 500 | 355 | 180 | 80 | `docs/rto-rpo-governance.md` |
| R4 | Validate recovery readiness | Process | 715 | 355 | 190 | 80 | `docs/recovery-validation-matrix.md` |
| R5 | Approve test / invocation | Human approval | 950 | 355 | 180 | 80 | `governance-models/recovery-approval-workflow.md` |
| R6 | Test / failover / failback | Process | 1170 | 355 | 190 | 80 | `playbooks/*`, `docs/failover-orchestration.md` |
| R7 | Lessons + readiness update | Process | 1400 | 355 | 130 | 80 | `templates/post-dr-lessons-learned.md` |
| R8 | DR governance structure | Control | 330 | 180 | 220 | 76 | `governance-models/dr-governance-structure.md` |
| R9 | Recovery dependencies | Data store | 730 | 180 | 220 | 76 | `templates/application-recovery-template.md` |
| R10 | Recovery evidence + confidence | Artifact | 1070 | 600 | 260 | 82 | `evidence/impact-metrics.md` |

### Connectors

| ID | From → To | Label / route | Type |
| --- | --- | --- | --- |
| E1–E6 | R1→R2→R3→R4→R5→R6→R7 | impact, tier, objectives, readiness, authorization, results | primary |
| E7 | R8.S → R5.N | decision rights | control |
| E8 | R9.S → R4.N | dependency evidence | control |
| E9 | R6.S → R10.N | test evidence via `(1265,540) → (1200,540)` | primary |
| E10 | R7.S → R2.S | retier / improve via `(1465,520) → (368,520)` | feedback |

## RA-11 — Enterprise Architecture Blueprints

**Repository:** `enterprise-architecture-blueprints`  
**Badge:** `REFERENCE MODEL`  
**Purpose:** Move from current-state evidence through capabilities and target
architecture into standards, review, and an executable modernization roadmap.

### Nodes

| ID | Label | Role | x | y | w | h | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| B1 | Current-state architecture | Intake | 70 | 355 | 180 | 80 | `docs/framework-overview.md` |
| B2 | Business + technology capability view | Process | 285 | 355 | 190 | 80 | `capability-models/*` |
| B3 | Gap + modernization analysis | Process | 510 | 355 | 190 | 80 | `docs/modernization-strategy.md` |
| B4 | Target-state blueprint | Artifact | 735 | 355 | 190 | 80 | `docs/target-state-architecture.md` |
| B5 | Standards conformance | Decision | 960 | 345 | 165 | 100 | `standards/*` |
| B6 | Architecture review board | Human approval | 1170 | 355 | 180 | 80 | `governance-models/architecture-review-board.md` |
| B7 | Transformation roadmap | Artifact | 1390 | 355 | 140 | 80 | `roadmaps/*` |
| B8 | Architecture principles | Control | 330 | 180 | 220 | 76 | `docs/architecture-principles.md` |
| B9 | Integration + hybrid patterns | Data store | 720 | 180 | 240 | 76 | `docs/enterprise-integration.md`, `hybrid-cloud-architecture.md` |
| B10 | Review decision record | Artifact | 1080 | 600 | 240 | 82 | `templates/architecture-review-template.md` |

### Connectors

| ID | From → To | Label / route | Type |
| --- | --- | --- | --- |
| E1–E6 | B1→B2→B3→B4→B5→B6→B7 | baseline, capabilities, gaps, target, conformance, approved sequence | primary |
| E7 | B8.S → B3.N | principles | control |
| E8 | B9.S → B4.N | approved patterns | control |
| E9 | B6.S → B10.N | decision + exception via `(1260,540) → (1200,540)` | human handoff |
| E10 | B7.S → B1.S | refresh baseline via `(1460,520) → (160,520)` | feedback |

## RA-12 — Enterprise Resilience Maturity Model

**Repository:** `enterprise-resilience-maturity-model`  
**Badge:** `REFERENCE MODEL`  
**Purpose:** Assess reliability, DR, observability, and FinOps maturity, then
turn validated gaps into a governed improvement cycle.

### Nodes

| ID | Label | Role | x | y | w | h | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| M1 | Governance scope | Intake | 70 | 355 | 180 | 80 | `docs/resilience-governance.md` |
| M2 | Multi-domain assessment | Process | 285 | 355 | 190 | 80 | `docs/dr-maturity.md`, `finops-maturity.md`, `observability-maturity.md` |
| M3 | Evidence scoring | Process | 510 | 355 | 180 | 80 | `models/resilience-scoring-model.md` |
| M4 | Maturity level 1–5 | Decision | 725 | 345 | 165 | 100 | `maturity-levels/*` |
| M5 | Findings + target state | Process | 940 | 355 | 180 | 80 | `scorecards/enterprise-resilience-scorecard.md` |
| M6 | Improvement roadmap | Artifact | 1155 | 355 | 180 | 80 | `templates/improvement-plan-template.md` |
| M7 | Execute + reassess | Process | 1370 | 355 | 160 | 80 | `templates/maturity-assessment-template.md` |
| M8 | Reliability governance model | Control | 330 | 180 | 230 | 76 | `models/reliability-governance-model.md` |
| M9 | Executive resilience dashboard | Artifact | 710 | 600 | 250 | 82 | `dashboards/resilience-dashboard.md` |
| M10 | Executive review | Human approval | 1090 | 600 | 220 | 82 | `docs/executive-resilience-reporting.md` |

### Connectors

| ID | From → To | Label / route | Type |
| --- | --- | --- | --- |
| E1–E6 | M1→M2→M3→M4→M5→M6→M7 | scope, evidence, score, level, gaps, funded actions | primary |
| E7 | M8.S → M2.N | governance criteria | control |
| E8 | M3.S → M9.N | score set via `(600,540) → (835,540)` | primary |
| E9 | M9.E → M10.W | executive view | human handoff |
| E10 | M10.N → M6.S | prioritization via `(1200,570) → (1245,570)` | control |
| E11 | M7.S → M1.S | reassessment via `(1450,520) → (160,520)` | feedback |

## RA-17 — Multi-Cloud Governance Model

**Repository:** `multi-cloud-governance-model`  
**Badge:** `REFERENCE MODEL`  
**Purpose:** Apply a common policy baseline across landing zones, architecture
review, drift detection, compliance evidence, and governance reporting.

### Nodes

| ID | Label | Role | x | y | w | h | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| L1 | Enterprise policy baseline | Control | 70 | 355 | 180 | 80 | `docs/policy-governance.md` |
| L2 | AWS landing zone | Process | 285 | 330 | 170 | 70 | `docs/cloud-landing-zones.md` |
| L3 | Azure landing zone | Process | 285 | 415 | 170 | 70 | `docs/cloud-landing-zones.md` |
| L4 | GCP / hybrid landing zone | Process | 285 | 500 | 170 | 70 | `docs/cloud-landing-zones.md` |
| L5 | Architecture review | Human approval | 530 | 385 | 180 | 80 | `governance-models/architecture-review-board.md` |
| L6 | Continuous drift detection | Process | 785 | 385 | 190 | 80 | `docs/drift-detection.md` |
| L7 | Control + compliance evidence | Data store | 1040 | 385 | 200 | 80 | `docs/compliance-alignment.md`, `governance-control-map.md` |
| L8 | Governance reporting | Artifact | 1305 | 385 | 200 | 80 | `docs/framework-overview.md` |
| L9 | Policy owners + exceptions | Control | 390 | 180 | 230 | 76 | `governance-models/governance-operating-model.md` |
| L10 | Maturity + remediation backlog | Data store | 900 | 650 | 260 | 82 | `maturity-model/cloud-governance-maturity.md` |

### Connectors

| ID | From → To | Label / route | Type |
| --- | --- | --- | --- |
| E1–E3 | L1.E → L2/L3/L4.W | guardrails; use bus at `x=265` | control |
| E4–E6 | L2/L3/L4.E → L5.W | proposed architecture; use bus at `x=495` | primary |
| E7 | L5.E → L6.W | approved state | primary |
| E8 | L6.E → L7.W | drift findings | primary |
| E9 | L7.E → L8.W | compliance posture | primary |
| E10 | L9.S → L5.N | decision rights | control |
| E11 | L6.S → L10.N | remediation item via `(880,600) → (1030,600)` | primary |
| E12 | L10.W → L1.S | policy update via `(870,735) → (160,735) → (160,455)` | feedback |

## RA-20 — Platform Engineering Operating Model

**Repository:** `platform-engineering-operating-model`  
**Badge:** `REFERENCE MODEL`  
**Purpose:** Connect platform strategy and paved-road products to self-service
delivery, governance, observability, feedback, and roadmap evolution.

### Nodes

| ID | Label | Role | x | y | w | h | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| P1 | Platform strategy | Intake | 70 | 355 | 180 | 80 | `docs/platform-engineering-strategy.md` |
| P2 | Platform team + product model | Process | 285 | 355 | 190 | 80 | `operating-models/platform-team-model.md` |
| P3 | Service catalog / paved roads | Artifact | 510 | 355 | 190 | 80 | `docs/internal-developer-platforms.md` |
| P4 | Self-service workflows | Process | 735 | 355 | 180 | 80 | `docs/self-service-engineering.md` |
| P5 | Governance + policy gates | Control | 950 | 355 | 180 | 80 | `docs/platform-governance.md` |
| P6 | Platform observability | Process | 1165 | 355 | 180 | 80 | `docs/platform-observability.md` |
| P7 | Roadmap evolution | Process | 1380 | 355 | 150 | 80 | `templates/platform-roadmap-template.md` |
| P8 | Developer teams | Actor | 330 | 180 | 200 | 64 | `docs/developer-experience.md` |
| P9 | Experience + operating scorecards | Data store | 710 | 180 | 250 | 76 | `scorecards/*` |
| P10 | Platform KPI dashboard | Artifact | 1080 | 600 | 240 | 82 | `dashboards/platform-kpi-dashboard.md` |

### Connectors

| ID | From → To | Label / route | Type |
| --- | --- | --- | --- |
| E1–E6 | P1→P2→P3→P4→P5→P6→P7 | strategy, products, templates, request, controls, outcomes | primary |
| E7 | P8.S → P4.N | consume / feedback via `(430,300) → (825,300)` | primary |
| E8 | P9.S → P6.N | experience targets via `(835,300) → (1255,300)` | control |
| E9 | P6.S → P10.N | platform signals via `(1255,540) → (1200,540)` | primary |
| E10 | P10.W → P7.S | roadmap priorities via `(1050,690) → (1455,690) → (1455,455)` | feedback |

## RA-21 — Predictive Reliability Models

**Repository:** `predictive-reliability-models`  
**Badge:** `REFERENCE MODEL`  
**Purpose:** Convert operational signals into a transparent risk score,
prioritized intervention, validation, and learned model adjustments.

### Nodes

| ID | Label | Role | x | y | w | h | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| Q1 | Service signals | Intake | 70 | 355 | 180 | 80 | `docs/predictive-reliability-strategy.md` |
| Q2 | Detect anomalies | Process | 285 | 355 | 180 | 80 | `docs/anomaly-detection.md` |
| Q3 | Reliability risk score | Process | 500 | 355 | 180 | 80 | `models/reliability-risk-model.md` |
| Q4 | Prioritize risk | Decision | 715 | 345 | 165 | 100 | `models/predictive-alerting-model.md` |
| Q5 | Operational response | Process | 930 | 355 | 180 | 80 | `models/sre-reliability-operations-map.md` |
| Q6 | Validate outcome | Process | 1145 | 355 | 180 | 80 | `templates/predictive-reliability-review.md` |
| Q7 | Learn + recalibrate | Process | 1360 | 355 | 170 | 80 | `docs/predictive-reliability-playbook.md` |
| Q8 | SLO + business impact context | Data store | 330 | 180 | 250 | 76 | `docs/operational-intelligence.md` |
| Q9 | Scoring thresholds | Control | 720 | 180 | 210 | 76 | `models/anomaly-scoring-model.md` |
| Q10 | Reliability dashboard | Artifact | 1080 | 600 | 240 | 82 | `dashboards/predictive-reliability-dashboard.md` |

### Connectors

| ID | From → To | Label / route | Type |
| --- | --- | --- | --- |
| E1–E6 | Q1→Q2→Q3→Q4→Q5→Q6→Q7 | signal, anomaly, score, priority, action, result | primary |
| E7 | Q8.S → Q3.N | impact weighting | control |
| E8 | Q9.S → Q4.N | thresholds | control |
| E9 | Q6.S → Q10.N | validated result via `(1235,540) → (1200,540)` | primary |
| E10 | Q7.S → Q2.S | tune model via `(1445,520) → (375,520)` | feedback |

## RA-22 — Self-Healing Cloud Operations

**Repository:** `self-healing-cloud-operations`  
**Badge:** `REFERENCE MODEL`  
**Purpose:** Make event correlation, automation eligibility, remediation,
validation, escalation, rollback, and learning explicit.

### Nodes

| ID | Label | Role | x | y | w | h | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| H1 | Events + alerts | Intake | 70 | 355 | 180 | 80 | `automation-models/event-correlation-model.md` |
| H2 | Correlate + classify | Process | 285 | 355 | 180 | 80 | `incident-classification-model.md` |
| H3 | Automation eligible? | Decision | 500 | 345 | 165 | 100 | `docs/automation-governance.md` |
| H4 | Execute remediation | Process | 715 | 355 | 180 | 80 | `automation-models/remediation-workflow.md` |
| H5 | Validate recovery | Decision | 930 | 345 | 165 | 100 | `templates/remediation-validation-template.md` |
| H6 | Close or escalate / rollback | Process | 1145 | 355 | 190 | 80 | `workflows/incident-response-workflow.md` |
| H7 | Learn + improve playbook | Process | 1380 | 355 | 150 | 80 | `playbooks/self-healing-playbook.md` |
| H8 | Approved automation catalog | Data store | 310 | 180 | 250 | 76 | `playbooks/auto-remediation-playbook.md` |
| H9 | Human approval | Human approval | 720 | 180 | 200 | 76 | `docs/automation-governance.md` |
| H10 | KPI + audit evidence | Artifact | 1080 | 600 | 240 | 82 | `dashboards/self-healing-kpi-dashboard.md` |

### Connectors

| ID | From → To | Label / route | Type |
| --- | --- | --- | --- |
| E1–E6 | H1→H2→H3→H4→H5→H6→H7 | event, class, approved action, execution, validation, result | primary |
| E7 | H8.S → H3.N | allowlist + guardrails | control |
| E8 | H3.N → H9.S | approval required | human handoff |
| E9 | H9.S → H4.N | approved | human handoff |
| E10 | H5.S → H10.N | evidence via `(1013,540) → (1200,540)` | primary |
| E11 | H7.S → H8.S | playbook update via `(1455,520) → (435,520) → (435,275)` | feedback |

## RA-23 — SLO-Driven Cloud Architecture

**Repository:** `slo-driven-cloud-architecture`  
**Badge:** `REFERENCE MODEL`  
**Purpose:** Tie critical user journeys to measurable SLIs, SLOs, error budgets,
release decisions, and executive tradeoff review.

### Nodes

| ID | Label | Role | x | y | w | h | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| S1 | Critical user journey | Intake | 70 | 355 | 180 | 80 | `docs/slo-strategy.md` |
| S2 | Select SLI | Process | 285 | 355 | 180 | 80 | `models/sli-examples.md` |
| S3 | Set SLO target | Process | 500 | 355 | 180 | 80 | `templates/slo-template.md` |
| S4 | Measure error budget | Process | 715 | 355 | 180 | 80 | `docs/error-budget-model.md` |
| S5 | Release / reliability decision | Decision | 930 | 345 | 165 | 100 | `models/slo-scorecard.md` |
| S6 | Optimize reliability / cost | Process | 1145 | 355 | 190 | 80 | `docs/reliability-vs-cost.md` |
| S7 | Review + reset | Process | 1380 | 355 | 150 | 80 | `docs/executive-reporting.md` |
| S8 | Service ownership | Control | 330 | 180 | 210 | 76 | `docs/framework-overview.md` |
| S9 | Reliability policy | Control | 720 | 180 | 210 | 76 | `templates/error-budget-template.md` |
| S10 | Reliability dashboard | Artifact | 1080 | 600 | 240 | 82 | `dashboards/sample-reliability-dashboard.md` |

### Connectors

| ID | From → To | Label / route | Type |
| --- | --- | --- | --- |
| E1–E6 | S1→S2→S3→S4→S5→S6→S7 | journey, indicator, target, remaining budget, decision, outcome | primary |
| E7 | S8.S → S2.N | accountable owner | control |
| E8 | S9.S → S5.N | budget policy | control |
| E9 | S4.S → S10.N | reliability state via `(805,540) → (1200,540)` | primary |
| E10 | S7.S → S3.S | revise target via `(1455,520) → (590,520)` | feedback |

## RA-24 — SRE Reliability Models

**Repository:** `sre-reliability-models`  
**Badge:** `REFERENCE MODEL`  
**Purpose:** Show service ownership, objectives, error-budget governance,
incident operations, improvement backlog, and trend reporting as one loop.

### Nodes

| ID | Label | Role | x | y | w | h | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| V1 | Service ownership + goals | Intake | 70 | 355 | 180 | 80 | `models/sre-reliability-operations-map.md` |
| V2 | Define SLO / SLI | Process | 285 | 355 | 180 | 80 | `docs/slo-sli-governance.md` |
| V3 | Track error budget | Process | 500 | 355 | 180 | 80 | `docs/error-budget-governance.md` |
| V4 | Incident response | Process | 715 | 355 | 180 | 80 | `docs/incident-management.md` |
| V5 | Learning review | Human approval | 930 | 355 | 180 | 80 | `templates/incident-postmortem-template.md` |
| V6 | Reliability backlog | Data store | 1145 | 355 | 180 | 80 | `templates/reliability-review-template.md` |
| V7 | Trend reporting | Artifact | 1360 | 355 | 170 | 80 | `dashboards/reliability-kpi-dashboard.md` |
| V8 | Availability + MTTR models | Data store | 320 | 180 | 240 | 76 | `models/availability-model.md`, `mttr-reduction-model.md` |
| V9 | Maturity scorecard | Data store | 720 | 180 | 210 | 76 | `scorecards/sre-maturity-scorecard.md` |
| V10 | Release policy | Decision | 1080 | 600 | 220 | 100 | error-budget governance |

### Connectors

| ID | From → To | Label / route | Type |
| --- | --- | --- | --- |
| E1–E6 | V1→V2→V3→V4→V5→V6→V7 | goals, objective, state, incident, action items, delivery, trend | primary |
| E7 | V8.S → V2.N | model definitions | control |
| E8 | V9.S → V5.N | maturity context | control |
| E9 | V3.S → V10.N | budget state via `(590,540) → (1190,540)` | control |
| E10 | V10.N → V6.S | pace / freeze delivery via `(1190,570) → (1235,570)` | control |
| E11 | V7.S → V1.S | service review via `(1445,520) → (160,520)` | feedback |

## RA-25 — Cloud Technical Due Diligence

**Repository:** `technical-due-diligence-cloud`  
**Badge:** `REFERENCE MODEL`  
**Purpose:** Convert evidence across architecture, reliability, security, DR,
and FinOps into material findings, decision impact, and a remediation path.

### Nodes

| ID | Label | Role | x | y | w | h | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| D1 | Deal / initiative scope | Intake | 70 | 355 | 180 | 80 | `docs/framework-overview.md` |
| D2 | Evidence collection | Process | 285 | 355 | 180 | 80 | `templates/due-diligence-questionnaire.md` |
| D3 | Domain assessment | Process | 500 | 355 | 180 | 80 | `assessment-models/technical-due-diligence-matrix.md` |
| D4 | Material findings | Decision | 715 | 345 | 165 | 100 | `assessment-models/saas-platform-risk-model.md` |
| D5 | Investment / execution impact | Process | 930 | 355 | 190 | 80 | `assessment-models/technical-health-scorecard.md` |
| D6 | Executive decision | Human approval | 1160 | 355 | 180 | 80 | `templates/executive-summary-template.md` |
| D7 | Remediation roadmap | Artifact | 1380 | 355 | 150 | 80 | `templates/remediation-roadmap-template.md` |
| D8 | Architecture + reliability evidence | Data store | 230 | 180 | 270 | 76 | `docs/architecture-risk-review.md`, `reliability-assessment.md` |
| D9 | Security + DR + FinOps evidence | Data store | 620 | 180 | 270 | 76 | relevant assessment docs |
| D10 | Risk and maturity scorecards | Artifact | 1080 | 600 | 250 | 82 | `scorecards/*` |

### Connectors

| ID | From → To | Label / route | Type |
| --- | --- | --- | --- |
| E1–E6 | D1→D2→D3→D4→D5→D6→D7 | scope, evidence, scores, material risk, implication, decision | primary |
| E7 | D8.S → D3.N25 | technical evidence | control |
| E8 | D9.S → D3.N75 | risk evidence | control |
| E9 | D3.S → D10.N | score set via `(590,540) → (1205,540)` | primary |
| E10 | D10.N → D6.S | executive risk view via `(1205,570) → (1250,570)` | human handoff |
| E11 | D7.S → D2.S | confirm remediation via `(1455,520) → (375,520)` | feedback |

## RA-27 — Marella Reliability Model

**Repository:** `MarellaReliabilityModel`  
**Badge:** `REFERENCE MODEL`  
**Purpose:** Show the concise model described by the repository: predictive
incident detection, automated response, and FinOps-aware reliability improvement.

### Nodes

| ID | Label | Role | x | y | w | h | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| M1 | Multi-cloud financial systems | Intake | 70 | 355 | 180 | 80 | `README.md` |
| M2 | Metrics + logs + traces | Process | 285 | 355 | 180 | 80 | observability scope in `README.md` |
| M3 | Predictive ML detection | Process | 500 | 355 | 180 | 80 | predictive incident detection in `README.md` |
| M4 | Reliability risk decision | Decision | 715 | 345 | 165 | 100 | inferred decision boundary from response requirement |
| M5 | Automated response | Process | 930 | 355 | 180 | 80 | automated incident response in `README.md` |
| M6 | Remediation validation | Process | 1145 | 355 | 180 | 80 | remediation scope in `README.md` |
| M7 | Reliability + cost outcome | Artifact | 1360 | 355 | 170 | 80 | reliability and cost optimization in `README.md` |
| M8 | SLO / impact context | Data store | 330 | 180 | 220 | 76 | conceptual context required by stated model |
| M9 | FinOps cost signals | Data store | 720 | 180 | 210 | 76 | FinOps-driven optimization in `README.md` |
| M10 | Learning / model tuning | Process | 1080 | 600 | 240 | 82 | conceptual feedback needed for predictive model |

### Connectors

| ID | From → To | Label / route | Type |
| --- | --- | --- | --- |
| E1–E6 | M1→M2→M3→M4→M5→M6→M7 | telemetry, features, prediction, approved action, result, validated outcome | primary |
| E7 | M8.S → M3.N | reliability context | control |
| E8 | M9.S → M4.N | cost / impact weighting | control |
| E9 | M6.S → M10.N | observed outcome via `(1235,540) → (1200,540)` | primary |
| E10 | M10.W → M3.S | tune thresholds / model via `(1050,690) → (590,690) → (590,455)` | feedback |

### Drawing notes

- Add a subtitle: `conceptual model based on README; no executable runtime is evidenced`.
- Use generic ML and telemetry shapes. Do not invent a cloud provider, model
  platform, vector store, message bus, or autonomous agent.
- Label M4 outcomes `automate`, `human review`, and `observe`.

## RA-28 — Multi-Cloud Governance and SRE Framework

**Repository:** `Multi-Cloud-Governance-SRE-Framework`  
**Badge:** `REFERENCE MODEL`  
**Purpose:** Show the three-layer governance, SRE, and observability model over
AWS, Azure, and GCP, with FinTech evidence and research publication outputs.

### Containers

| ID | Label | x | y | w | h |
| --- | --- | ---: | ---: | ---: | ---: |
| Z1 | Governance layer | 150 | 165 | 1300 | 130 |
| Z2 | SRE reliability layer | 150 | 325 | 1300 | 130 |
| Z3 | Observability layer | 150 | 485 | 1300 | 130 |
| Z4 | Cloud platforms and research outcomes | 150 | 645 | 1300 | 130 |

### Nodes

| ID | Label | Role | x | y | w | h | Evidence |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| G1 | Policy enforcement | Control | 210 | 200 | 200 | 70 | `case-study/fintech-use-case.md` |
| G2 | Compliance controls | Control | 510 | 200 | 200 | 70 | `case-study/fintech-use-case.md` |
| G3 | Cost governance | Control | 810 | 200 | 200 | 70 | `case-study/fintech-use-case.md` |
| G4 | Standardized governance decision | Decision | 1110 | 190 | 210 | 90 | overview and proposed solution |
| G5 | SLOs + SLIs | Process | 210 | 360 | 200 | 70 | SRE layer description |
| G6 | Error budgets | Process | 510 | 360 | 200 | 70 | SRE layer description |
| G7 | Incident response | Process | 810 | 360 | 200 | 70 | SRE layer description |
| G8 | Reliability review | Human approval | 1110 | 360 | 210 | 70 | unified operating model |
| G9 | Logs | Data store | 210 | 520 | 200 | 70 | observability layer description |
| G10 | Metrics | Data store | 510 | 520 | 200 | 70 | observability layer description |
| G11 | Traces | Data store | 810 | 520 | 200 | 70 | observability layer description |
| G12 | Cross-cloud correlation | Process | 1110 | 520 | 210 | 70 | cross-cloud observability |
| G13 | AWS | External system | 210 | 680 | 180 | 70 | case-study problem statement |
| G14 | Azure | External system | 460 | 680 | 180 | 70 | case-study problem statement |
| G15 | GCP | External system | 710 | 680 | 180 | 70 | case-study problem statement |
| G16 | FinTech case-study evidence | Artifact | 960 | 680 | 220 | 70 | `case-study/fintech-use-case.md` |
| G17 | SSRN + conference publication | Artifact | 1250 | 680 | 150 | 70 | `README.md` |

### Connectors

| ID | From → To | Label / route | Type |
| --- | --- | --- | --- |
| E1–E3 | G1→G2→G3→G4 | policy, compliance posture, cost constraints | control |
| E4–E6 | G5→G6→G7→G8 | objectives, budget state, response outcome | primary |
| E7–E9 | G9→G10→G11→G12 | correlated telemetry | primary |
| E10–E12 | G13/G14/G15.N → G12.S | provider signals; use bus at `y=630` | primary |
| E13 | G12.N → G7.S | incident signal | `(1215,475) → (910,475)` | primary |
| E14 | G8.N → G4.S | reliability posture | `(1215,315) → (1215,290)` | control |
| E15 | G4.W → G5.N | governed SLOs | `(1075,235) → (310,235) → (310,325)` | control |
| E16 | G8.S → G16.N | validated outcomes | `(1215,630) → (1070,630)` | primary |
| E17 | G16.E → G17.W | research evidence | — | primary |
| E18 | G16.N → G1.S | improvement feedback | `(1070,630) → (170,630) → (170,235) → (210,235)` | feedback |

### Drawing notes

- Put the stated outcome figures in a callout beside G16:
  `99.99% availability`, `40% MTTR reduction`, `30% cost optimization`.
- Label those figures `case-study claims` unless supporting measurement evidence
  is added to the repository.
- Do not merge this figure with RA-01; this repository is the concise research
  model, while RA-01 represents the broader evolved MCGR ecosystem.
