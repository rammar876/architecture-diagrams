# Repository Reference Architecture Specifications

This directory is the drawing contract for one primary reference-architecture
figure per repository in the local and connected portfolio.

## Recommended authoring tool

Use **draw.io / diagrams.net** for the maintained source because these figures
need fixed coordinates, reusable containers, orthogonal routing, publication
exports, and manual refinement. Use Mermaid only to review the logical flow
before drawing; it does not preserve the page composition defined here.

## Specification set

| Document | Scope |
| --- | --- |
| [Drawing standard](drawio-coordinate-standard.md) | Canvas, grid, styles, layers, routing, export, and QA rules |
| [Runtime repositories](runtime-reference-architectures.md) | Repositories with a material application/runtime implementation |
| [Framework repositories](framework-reference-architectures.md) | Governance, reliability, resilience, FinOps, assessment, and operating-model repositories |
| [Portfolio repositories](portfolio-reference-architectures.md) | Hub, diagram library, publications, roadmaps, case studies, and showcase repositories |
| [Figure registry](figure-registry.md) | Complete inventory, status, source name, and recommended drawing order |

## Coordinate notation

All geometry is in draw.io page units:

- `x`, `y`: upper-left corner of a shape.
- `w`, `h`: width and height.
- Containers are drawn before their children.
- A child coordinate is **absolute page geometry**, not relative geometry.
- Edge waypoints use ordered pairs such as `(x1,y1) → (x2,y2)`.
- Ports use `N`, `E`, `S`, and `W`; numbered ports such as `E25` mean 25% down
  the east edge.

## Build sequence

1. Create a blank draw.io file with the canvas and grid from the drawing standard.
2. Create the layers in the prescribed order.
3. Add the title, subtitle, status badge, and legend.
4. Draw zones and lanes using the container table.
5. Place nodes using the exact geometry table.
6. Add primary edges, then feedback/control edges, then trust-boundary annotations.
7. Run the collision, semantic, evidence, and export checks.
8. Save the source in `source-files/` and exports in the appropriate family folder.

## Source naming

Use:

```text
source-files/<figure-id>--<repo-name>.drawio
```

Export:

```text
exports/<figure-id>--<repo-name>.svg
exports/<figure-id>--<repo-name>.png
exports/<figure-id>--<repo-name>.pdf
```

Do not change a figure ID after publication.
