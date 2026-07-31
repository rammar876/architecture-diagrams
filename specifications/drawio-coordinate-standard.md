# Draw.io Coordinate and Visual Standard

## 1. Page setup

### Standard landscape canvas

Use for six-to-eight stage operating models:

| Property | Value |
| --- | --- |
| Page size | `1600 × 900` |
| Grid | `10` |
| Page view | On |
| Background | `#FFFFFF` |
| Border | None |
| Shadow | Off globally |
| Zoom while drawing | 100% |
| Export margin | 24 |

### Extended runtime canvas

Use for runtime systems with infrastructure, data, and controls:

| Property | Value |
| --- | --- |
| Page size | `1800 × 1100` |
| Grid | `10` |
| Page view | On |
| Background | `#FFFFFF` |
| Export margin | 24 |

### Reserved page regions

| Region | Standard canvas | Runtime canvas |
| --- | --- | --- |
| Title | `x=60, y=34, w=1100, h=42` | `x=60, y=34, w=1300, h=42` |
| Subtitle | `x=60, y=78, w=1200, h=28` | `x=60, y=78, w=1450, h=28` |
| Status badge | `x=1330, y=40, w=200, h=32` | `x=1530, y=40, w=210, h=32` |
| Main drawing | `x=60, y=130, w=1480, h=650` | `x=60, y=130, w=1680, h=820` |
| Legend | `x=60, y=808, w=760, h=56` | `x=60, y=982, w=920, h=70` |
| Evidence note | `x=850, y=808, w=690, h=56` | `x=1010, y=982, w=730, h=70` |

## 2. Layers

Create these draw.io layers in this exact bottom-to-top order:

1. `00-page`
2. `10-zones`
3. `20-nodes`
4. `30-primary-flows`
5. `40-control-feedback`
6. `50-trust-boundaries`
7. `60-annotations`

Lock `00-page` and `10-zones` after placement. Keep edges behind nodes.

## 3. Shape vocabulary

| Semantic role | Draw.io shape | Geometry | Fill | Stroke |
| --- | --- | --- | --- | --- |
| Actor / stakeholder | Rounded rectangle | `140 × 64` | `#F5F7FA` | `#5F6B7A` |
| Intake / source | Parallelogram | `160 × 70` | `#E8F1FB` | `#3973AC` |
| Process / service | Rounded rectangle | `180 × 76` | `#E8F1FB` | `#3973AC` |
| Decision / gate | Rhombus | `140 × 100` | `#FFF4D6` | `#B7791F` |
| Data store | Cylinder | `170 × 76` | `#E9F7EF` | `#2E7D5B` |
| Artifact / document | Document | `165 × 76` | `#F3EBFA` | `#7451A6` |
| External system | Rectangle, double border | `175 × 76` | `#F5F7FA` | `#5F6B7A` |
| Control / policy | Hexagon | `165 × 76` | `#FDECEC` | `#B94A48` |
| Human approval | Rounded rectangle, thick border | `180 × 76` | `#FFF4D6` | `#8A5A00` |
| Zone / trust boundary | Swimlane/container | variable | transparent or 4% fill | `#AAB2BD` |

Do not use cloud-provider icons unless the repository actually binds to that
provider. Generic platform shapes are safer for conceptual figures.

## 4. Typography

| Element | Font | Size | Weight | Alignment |
| --- | --- | --- | --- | --- |
| Figure title | Arial | 24 | Bold | Left |
| Subtitle | Arial | 13 | Normal | Left |
| Zone header | Arial | 14 | Bold | Left |
| Node title | Arial | 12 | Bold | Center |
| Node detail | Arial | 10 | Normal | Center |
| Edge label | Arial | 10 | Normal | Center |
| Annotation | Arial | 10 | Normal | Left |
| Status badge | Arial | 11 | Bold | Center |

Use at most three lines per node. Preferred pattern:

```text
Capability name
technology or owner
short responsibility
```

## 5. Color semantics

Color is semantic, not decorative:

- Blue: work, compute, orchestration, processing.
- Green: durable state, registries, evidence, metrics.
- Purple: documents, reports, exports, publication artifacts.
- Amber: decisions, gates, review, approval.
- Red: controls, risk, policy, security boundaries.
- Gray: actors, external systems, contextual components.

Every colored shape must also have a text label; color alone never carries meaning.

## 6. Edge standard

### Primary data or work flow

- Stroke: `#3973AC`, width `2`.
- End arrow: block.
- Routing: orthogonal.
- Label: active noun or payload, for example `evidence package`.

### Control / policy flow

- Stroke: `#B94A48`, width `1.5`, dashed.
- End arrow: open.
- Route on the control layer.

### Feedback / learning flow

- Stroke: `#7451A6`, width `1.5`, dashed.
- End arrow: block.
- Prefer routing below the main flow.

### Human handoff

- Stroke: `#8A5A00`, width `2`.
- End arrow: block.

### Edge placement rules

- Use explicit source and target ports.
- Keep at least `20` units between an edge and unrelated node geometry.
- Never route an edge through a node or node label.
- Prefer one shared bus only when three or more parallel sources share a target.
- Edge labels sit on horizontal segments and never overlap a turn.
- Crossing count target: zero; maximum accepted: two per figure.
- Use a line jump only when a crossing cannot be removed.

## 7. Containers and trust boundaries

- Zone header height: `34`.
- Zone inner padding: `24` on all sides.
- Child nodes must remain at least `20` units inside the container body.
- Nested containers must use a lighter stroke and no additional saturated fill.
- A security or tenancy boundary uses a red dashed rounded rectangle on
  `50-trust-boundaries`; it is not a normal zone.
- Label a boundary with the enforcement mechanism, not a vague term:
  `SSO + MFA`, `tenant_id enforced`, `human approval required`.

## 8. Status language

Every figure gets one badge:

| Badge | Meaning |
| --- | --- |
| `IMPLEMENTED` | The dominant components are evidenced in current code/configuration. |
| `IMPLEMENTED + TARGET` | Current components are shown with explicitly labeled target additions. |
| `REFERENCE MODEL` | The repository describes an operating or governance model, not a deployed runtime. |
| `CONTENT WORKFLOW` | The architecture is a managed artifact/research workflow. |

Use a dashed outline for target-only nodes and add `(target)` to the label.

## 9. Figure footer

Legend content, left to right:

1. Process/service sample.
2. Store/evidence sample.
3. Decision/control sample.
4. Primary arrow.
5. Dashed feedback arrow.

Evidence note format:

```text
Evidence basis: <repo-relative files>. Solid = current/evidenced;
dashed node = target/recommended.
```

## 10. Draw.io construction details

- Disable automatic layout after initial placement.
- Set all node geometry numerically in **Format → Arrange → Geometry**.
- Use `Ctrl/Cmd+G` only for container-plus-header groups; do not group edges.
- Assign each shape an object ID equal to the specification node ID.
- Put the figure ID in page metadata and the draw.io page name.
- Add repository-relative evidence paths to each node's custom `evidence` property.
- Add the semantic type to custom property `role`.
- Add `status=current|target|conceptual` to custom property `status`.

## 11. Export standard

### SVG

- Transparent background: off.
- Include a copy of the diagram: on.
- Embed images: on.
- Text: keep as text.
- Border width: `24`.

### PNG

- Scale: 2×.
- Transparent background: off.
- Border width: `24`.
- Target width: `3200 px` for the standard canvas and `3600 px` for runtime.

### PDF

- Crop: on.
- Selection only: off.
- One figure page per draw.io page.
- Embed fonts where available.

## 12. QA checklist

### Geometry

- All x/y/w/h values match the specification.
- No node leaves its container.
- No text is clipped at 100% zoom.
- No edge intersects unrelated nodes.
- No figure exceeds its canvas.

### Semantics

- Runtime and target components are visually distinct.
- Every durable store has an inbound or outbound flow.
- Every decision has at least two labeled outcomes when branching is material.
- Human approval is visible where the source repository requires it.
- Feedback loops return to a real decision or backlog node.

### Evidence

- Every node has at least one repository-relative evidence path.
- Provider/product names appear only where evidenced.
- Conceptual repositories use capability names, not invented microservices.
- The evidence note lists the principal source files.

### Accessibility and publication

- Reading order follows left-to-right, then top-to-bottom.
- Color meaning is repeated with shape and text.
- Text remains legible in grayscale.
- SVG, PNG, and PDF exports contain the same revision and figure ID.
