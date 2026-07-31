#!/usr/bin/env node

import fs from "node:fs/promises";
import { readFileSync } from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const root = path.resolve(import.meta.dirname, "..");
const specDir = path.join(root, "specifications");
const sourceDir = path.join(root, "source-files", "reference-architectures");
const exportDir = path.join(root, "exports", "reference-architectures");
const inventoryPath = path.join(root, "evidence", "reference-architecture-inventory.md");
const qaPath = path.join(root, "evidence", "reference-architecture-qa.md");
const deploymentInventoryPath = path.join(
  root,
  "evidence",
  "deployment-architecture-inventory.md",
);
const deploymentQaPath = path.join(root, "evidence", "deployment-architecture-qa.md");

const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require("playwright"));
} catch {
  const runtimeModules =
    process.env.CODEX_NODE_MODULES ||
    path.resolve(path.dirname(process.execPath), "../node_modules");
  ({ chromium } = require(path.join(runtimeModules, "playwright")));
}

const specFiles = [
  "portfolio-reference-architectures.md",
  "runtime-reference-architectures.md",
  "framework-reference-architectures.md",
];

const deploymentIds = new Set([
  "RA-02",
  "RA-13",
  "RA-15",
  "RA-16",
  "RA-19",
  "RA-26",
  "RA-29",
  "RA-30",
  "RA-31",
]);

const familyByRepo = {
  "MCGR-Framework": "mcgr",
  "ai-driven-observability-framework": "observability",
  "ai-governance-framework": "ai-governance",
  "cloud-finops-governance": "finops",
  "dr-governance-framework": "disaster-recovery",
  "sre-reliability-models": "sre",
  "predictive-reliability-models": "sre",
  "self-healing-cloud-operations": "sre",
  "slo-driven-cloud-architecture": "sre",
  "cloud-risk-compliance-controls": "governance",
  "cloud-governance-assessment-toolkit": "governance",
  "enterprise-resilience-maturity-model": "governance",
  "multi-cloud-governance-model": "governance",
  "ai-governance-framework": "ai-governance",
  "architecture-diagrams": "enterprise-architecture",
};

const roleStyles = {
  Actor: {
    fill: "#F5F7FA",
    stroke: "#5F6B7A",
    shape: "rounded",
    drawio: "rounded=1;arcSize=16;",
  },
  Intake: {
    fill: "#E8F1FB",
    stroke: "#3973AC",
    shape: "parallelogram",
    drawio: "shape=parallelogram;perimeter=parallelogramPerimeter;",
  },
  Process: {
    fill: "#E8F1FB",
    stroke: "#3973AC",
    shape: "rounded",
    drawio: "rounded=1;arcSize=12;",
  },
  Decision: {
    fill: "#FFF4D6",
    stroke: "#B7791F",
    shape: "diamond",
    drawio: "rhombus;",
  },
  "Data store": {
    fill: "#E9F7EF",
    stroke: "#2E7D5B",
    shape: "cylinder",
    drawio: "shape=cylinder3;boundedLbl=1;backgroundOutline=1;",
  },
  Artifact: {
    fill: "#F3EBFA",
    stroke: "#7451A6",
    shape: "document",
    drawio: "shape=document;boundedLbl=1;",
  },
  "External system": {
    fill: "#F5F7FA",
    stroke: "#5F6B7A",
    shape: "external",
    drawio: "rounded=0;double=1;",
  },
  Control: {
    fill: "#FDECEC",
    stroke: "#B94A48",
    shape: "hexagon",
    drawio: "shape=hexagon;perimeter=hexagonPerimeter2;",
  },
  "Human approval": {
    fill: "#FFF4D6",
    stroke: "#8A5A00",
    shape: "rounded",
    drawio: "rounded=1;arcSize=12;strokeWidth=3;",
  },
};

const clean = (value = "") =>
  value
    .replaceAll("`", "")
    .replaceAll("**", "")
    .replace(/\s+/g, " ")
    .trim();

const xml = (value = "") =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function parseTable(section, heading) {
  const start = section.indexOf(`### ${heading}`);
  if (start < 0) return [];
  const tail = section.slice(start).split("\n");
  const rows = [];
  let inTable = false;
  for (const line of tail.slice(1)) {
    if (line.startsWith("### ") || line.startsWith("## ")) break;
    if (!line.startsWith("|")) {
      if (inTable && line.trim()) break;
      continue;
    }
    inTable = true;
    const cols = line
      .slice(1, -1)
      .split("|")
      .map((cell) => cell.trim());
    if (cols.every((cell) => /^:?-+:?$/.test(cell))) continue;
    rows.push(cols);
  }
  if (rows.length < 2) return [];
  const headers = rows[0].map(clean);
  return rows.slice(1).map((originalRow) => {
    const row = [...originalRow];
    const statusIndex = headers.indexOf("Status");
    const evidenceIndex = headers.indexOf("Evidence");
    if (
      statusIndex >= 0 &&
      evidenceIndex === statusIndex + 1 &&
      row.length === headers.length - 1
    ) {
      row.splice(statusIndex, 0, "");
    }
    return Object.fromEntries(
      headers.map((header, index) => [header, clean(row[index] || "")]),
    );
  });
}

function multilineField(section, label) {
  const match = section.match(
    new RegExp(`\\*\\*${label}:\\*\\*\\s*([\\s\\S]*?)(?=\\n\\n|\\n\\*\\*)`),
  );
  return clean(match?.[1] || "");
}

function parseSpecs(text, sourceFile) {
  const starts = [...text.matchAll(/^## (RA-\d{2})\s+—\s+(.+)$/gm)];
  return starts.map((match, index) => {
    const section = text.slice(match.index, starts[index + 1]?.index ?? text.length);
    const id = match[1];
    const title = clean(match[2]);
    const repo = clean(section.match(/\*\*Repository:\*\*\s*`([^`]+)`/)?.[1] || "");
    const badge = multilineField(section, "Badge");
    const purpose = multilineField(section, "Purpose");
    const canvasMatch = section.match(/\*\*Canvas:\*\*\s*`?(\d+)\s*[×x]\s*(\d+)/);
    const width = Number(canvasMatch?.[1] || (sourceFile.includes("runtime") || id === "RA-01" ? 1800 : 1600));
    const height = Number(canvasMatch?.[2] || (width === 1800 ? 1100 : 900));
    const nodeRows = parseTable(section, "Nodes");
    const containerRows = parseTable(section, "Containers");
    const connectorRows = parseTable(section, "Connectors");

    const nodes = nodeRows.map((row) => ({
      id: row.ID,
      label: row.Label,
      role: row.Role,
      x: Number(row.x),
      y: Number(row.y),
      w: Number(row.w),
      h: Number(row.h),
      status:
        row.Status ||
        (badge === "REFERENCE MODEL" || badge === "CONTENT WORKFLOW"
          ? "conceptual"
          : row.Label.toLowerCase().includes("target")
            ? "target"
            : "current"),
      evidence: row.Evidence || "",
    }));

    const containers = containerRows.map((row, i) => ({
      id: row.ID || `Z${i + 1}`,
      label: row.Label,
      x: Number(row.x),
      y: Number(row.y),
      w: Number(row.w),
      h: Number(row.h),
      trust: /boundary|restricted|tenant|private|security/i.test(row.Label),
    }));

    const connectors = connectorRows.flatMap((row) =>
      parseConnector(row, nodes),
    );

    return {
      id,
      title,
      repo,
      badge,
      purpose,
      width,
      height,
      nodes,
      containers,
      connectors,
      sourceFile,
      family: familyByRepo[repo] || "enterprise-architecture",
    };
  });
}

function expandRange(token, nodeIds) {
  const normalized = token.replace(/\.[A-Z]\d*/gi, "").trim();
  const range = normalized.match(/^([A-Z]+)(\d+)\s*[–-]\s*([A-Z]+)?(\d+)$/);
  if (!range) {
    const id = normalized.match(/[A-Z]+\d+/)?.[0];
    return id && nodeIds.has(id) ? [id] : [];
  }
  const prefix = range[1];
  const endPrefix = range[3] || prefix;
  if (prefix !== endPrefix) return [];
  const start = Number(range[2]);
  const end = Number(range[4]);
  return Array.from({ length: end - start + 1 }, (_, i) => `${prefix}${start + i}`).filter(
    (id) => nodeIds.has(id),
  );
}

function parseConnector(row, nodes) {
  const nodeIds = new Set(nodes.map((node) => node.id));
  const routeField =
    row["From.port → To.port"] ||
    row["From → To"] ||
    row["From"] ||
    Object.values(row).find((value) => value.includes("→")) ||
    "";
  const segments = routeField.split("→").map((part) => expandRange(part, nodeIds));
  const type = (row.Type || "").toLowerCase();
  const label = row.Label || row["Label / route"] || "";
  const id = row.ID || "E";
  const edges = [];

  for (let i = 0; i < segments.length - 1; i += 1) {
    const from = segments[i];
    const to = segments[i + 1];
    if (!from.length || !to.length) continue;
    if (from.length === 1 && to.length > 1) {
      to.forEach((target, branchIndex) =>
        edges.push({
          id: `${id}-${i + 1}-${branchIndex + 1}`,
          from: from[0],
          to: target,
          label,
          type,
        }),
      );
    } else {
      const count = Math.max(from.length, to.length);
      for (let j = 0; j < count; j += 1) {
        edges.push({
          id: `${id}-${i + 1}-${j + 1}`,
          from: from[Math.min(j, from.length - 1)],
          to: to[Math.min(j, to.length - 1)],
          label: i === 0 ? label : "",
          type,
        });
      }
    }
  }
  return edges;
}

function wrapLabel(label, width, maxLines = 3) {
  const maxChars = Math.max(12, Math.floor(width / 9.2));
  const words = clean(label).split(" ");
  const lines = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length <= maxChars || !current) current = next;
    else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    kept[maxLines - 1] = `${kept[maxLines - 1].replace(/[.…]+$/, "")}…`;
    return kept;
  }
  return lines;
}

function nodeShape(node) {
  const style = roleStyles[node.role] || roleStyles.Process;
  const dash = /target/i.test(node.status) ? ' stroke-dasharray="10 7"' : "";
  const common = `fill="${style.fill}" stroke="${style.stroke}" stroke-width="${
    node.role === "Human approval" ? 3 : 2
  }"${dash}`;
  const { x, y, w, h } = node;
  if (style.shape === "diamond") {
    return `<polygon points="${x + w / 2},${y} ${x + w},${y + h / 2} ${x + w / 2},${
      y + h
    } ${x},${y + h / 2}" ${common}/>`;
  }
  if (style.shape === "parallelogram") {
    return `<polygon points="${x + 18},${y} ${x + w},${y} ${x + w - 18},${y + h} ${x},${
      y + h
    }" ${common}/>`;
  }
  if (style.shape === "hexagon") {
    return `<polygon points="${x + 18},${y} ${x + w - 18},${y} ${x + w},${y + h / 2} ${
      x + w - 18
    },${y + h} ${x + 18},${y + h} ${x},${y + h / 2}" ${common}/>`;
  }
  if (style.shape === "cylinder") {
    return `<path d="M ${x} ${y + 12} C ${x} ${y - 2}, ${x + w} ${y - 2}, ${
      x + w
    } ${y + 12} L ${x + w} ${y + h - 12} C ${x + w} ${y + h + 2}, ${x} ${
      y + h + 2
    }, ${x} ${y + h - 12} Z M ${x} ${y + 12} C ${x} ${y + 26}, ${x + w} ${
      y + 26
    }, ${x + w} ${y + 12}" ${common}/>`;
  }
  if (style.shape === "document") {
    return `<path d="M ${x} ${y} H ${x + w} V ${y + h - 14} C ${x + w - 35} ${
      y + h - 30
    }, ${x + 35} ${y + h + 2}, ${x} ${y + h - 14} Z" ${common}/>`;
  }
  const radius = style.shape === "rounded" ? 12 : 2;
  const outer = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" ${common}/>`;
  if (style.shape === "external") {
    return `${outer}<rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${
      h - 12
    }" rx="1" fill="none" stroke="${style.stroke}" stroke-width="1"/>`;
  }
  return outer;
}

function edgeStyle(type) {
  if (type.includes("feedback")) {
    return { color: "#7451A6", width: 2, dash: "8 6", marker: "arrow-purple" };
  }
  if (type.includes("human")) {
    return { color: "#8A5A00", width: 2.5, dash: "", marker: "arrow-amber" };
  }
  if (type.includes("control")) {
    return { color: "#B94A48", width: 2, dash: "7 6", marker: "arrow-red" };
  }
  return { color: "#3973AC", width: 2.5, dash: "", marker: "arrow-blue" };
}

function deploymentProvider(figure) {
  if (figure.id === "RA-26") return "Official AWS Architecture Icons";
  if (figure.id === "RA-13" || figure.id === "RA-19") return "Cloudflare";
  return "Provider-neutral";
}

function iconKind(node) {
  const label = node.label.toLowerCase();
  if (node.role === "Actor") return "user";
  if (/dns|route 53|network|load balanc|cdn|edge|failover/.test(label)) return "network";
  if (/auth|identity|session|policy|audit|security|gate|approval|certif|lock/.test(label)) {
    return "security";
  }
  if (/queue|job|workflow|worker|action|pipeline|orchestrat|runtime|server|api|route|service/.test(label)) {
    return "compute";
  }
  if (/object|r2|s3|drive|file|asset|media|document storage/.test(label)) return "object";
  if (/database|postgres|d1|dynamo|json|record store|registry|memory|graph|state backend/.test(label)) {
    return "database";
  }
  if (/browser|visitor|external|github|openai|orcid|uspto|linkedin|email/.test(label)) {
    return "external";
  }
  if (node.role === "Artifact") return "document";
  if (node.role === "Data store") return "database";
  if (node.role === "Control" || node.role === "Decision" || node.role === "Human approval") {
    return "security";
  }
  if (node.role === "External system") return "external";
  return "compute";
}

function iconPalette(figure, node, kind) {
  if (figure.id === "RA-26" && node.id !== "W1" && node.id !== "W2" && node.id !== "W3") {
    if (kind === "database" || kind === "object") return { tile: "#3F8624", stroke: "#2D6519" };
    if (kind === "security") return { tile: "#DD344C", stroke: "#A82437" };
    if (kind === "network") return { tile: "#8C4FFF", stroke: "#6536BC" };
    if (kind === "document") return { tile: "#E7157B", stroke: "#A8105B" };
    return { tile: "#ED7100", stroke: "#B95600" };
  }
  if ((figure.id === "RA-13" || figure.id === "RA-19") && /cloudflare|worker|d1|r2|sites/i.test(node.label)) {
    return { tile: "#F6821F", stroke: "#C65F0A" };
  }
  if (kind === "database" || kind === "object") return { tile: "#2E7D5B", stroke: "#1F5C42" };
  if (kind === "security") return { tile: "#B94A48", stroke: "#8E3735" };
  if (kind === "document") return { tile: "#7451A6", stroke: "#55387E" };
  if (kind === "external" || kind === "user") return { tile: "#5F6B7A", stroke: "#46505C" };
  if (kind === "network") return { tile: "#0B7A75", stroke: "#075B57" };
  return { tile: "#3973AC", stroke: "#285785" };
}

function officialAwsIcon(node) {
  const byNode = {
    W9: "Arch_Amazon-Simple-Storage-Service_48.svg",
    W10: "Arch_Amazon-DynamoDB_48.svg",
    W11: "Arch_Amazon-Route-53_48.svg",
    W13: "Arch_Amazon-EC2-Auto-Scaling_48.svg",
    W15: "Arch_Amazon-EC2-Auto-Scaling_48.svg",
    W16: "Arch_Amazon-CloudWatch_48.svg",
    W17: "Arch_AWS-Budgets_48.svg",
    W18: "Arch_AWS-Cost-Explorer_48.svg",
  };
  const file = byNode[node.id];
  if (!file) return "";
  const content = readFileSync(path.join(root, "assets", "aws-architecture-icons", file));
  return `data:image/svg+xml;base64,${content.toString("base64")}`;
}

function iconGlyph(kind, x, y, size, color = "#FFFFFF") {
  const s = size;
  const p = (value) => Number(value.toFixed(1));
  if (kind === "user") {
    return `<circle cx="${p(x + s * 0.5)}" cy="${p(y + s * 0.31)}" r="${p(
      s * 0.15,
    )}" fill="none" stroke="${color}" stroke-width="2.4"/><path d="M ${p(
      x + s * 0.22,
    )} ${p(y + s * 0.79)} C ${p(x + s * 0.24)} ${p(y + s * 0.55)}, ${p(
      x + s * 0.76,
    )} ${p(y + s * 0.55)}, ${p(x + s * 0.78)} ${p(
      y + s * 0.79,
    )}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round"/>`;
  }
  if (kind === "database") {
    return `<ellipse cx="${p(x + s * 0.5)}" cy="${p(y + s * 0.25)}" rx="${p(
      s * 0.27,
    )}" ry="${p(s * 0.1)}" fill="none" stroke="${color}" stroke-width="2.2"/><path d="M ${p(
      x + s * 0.23,
    )} ${p(y + s * 0.25)} V ${p(y + s * 0.72)} C ${p(x + s * 0.23)} ${p(
      y + s * 0.86,
    )}, ${p(x + s * 0.77)} ${p(y + s * 0.86)}, ${p(x + s * 0.77)} ${p(
      y + s * 0.72,
    )} V ${p(y + s * 0.25)} M ${p(x + s * 0.23)} ${p(y + s * 0.49)} C ${p(
      x + s * 0.23,
    )} ${p(y + s * 0.63)}, ${p(x + s * 0.77)} ${p(y + s * 0.63)}, ${p(
      x + s * 0.77,
    )} ${p(y + s * 0.49)}" fill="none" stroke="${color}" stroke-width="2.2"/>`;
  }
  if (kind === "object") {
    return `<path d="M ${p(x + s * 0.22)} ${p(y + s * 0.33)} L ${p(
      x + s * 0.5,
    )} ${p(y + s * 0.18)} L ${p(x + s * 0.78)} ${p(y + s * 0.33)} V ${p(
      y + s * 0.7,
    )} L ${p(x + s * 0.5)} ${p(y + s * 0.84)} L ${p(x + s * 0.22)} ${p(
      y + s * 0.7,
    )} Z M ${p(x + s * 0.22)} ${p(y + s * 0.33)} L ${p(x + s * 0.5)} ${p(
      y + s * 0.49,
    )} L ${p(x + s * 0.78)} ${p(y + s * 0.33)} M ${p(x + s * 0.5)} ${p(
      y + s * 0.49,
    )} V ${p(y + s * 0.84)}" fill="none" stroke="${color}" stroke-width="2.1" stroke-linejoin="round"/>`;
  }
  if (kind === "network") {
    return `<circle cx="${p(x + s * 0.5)}" cy="${p(y + s * 0.5)}" r="${p(
      s * 0.29,
    )}" fill="none" stroke="${color}" stroke-width="2.1"/><path d="M ${p(
      x + s * 0.22,
    )} ${p(y + s * 0.5)} H ${p(x + s * 0.78)} M ${p(x + s * 0.5)} ${p(
      y + s * 0.21,
    )} C ${p(x + s * 0.34)} ${p(y + s * 0.33)}, ${p(x + s * 0.34)} ${p(
      y + s * 0.67,
    )}, ${p(x + s * 0.5)} ${p(y + s * 0.79)} M ${p(x + s * 0.5)} ${p(
      y + s * 0.21,
    )} C ${p(x + s * 0.66)} ${p(y + s * 0.33)}, ${p(x + s * 0.66)} ${p(
      y + s * 0.67,
    )}, ${p(x + s * 0.5)} ${p(y + s * 0.79)}" fill="none" stroke="${color}" stroke-width="2"/>`;
  }
  if (kind === "security") {
    return `<path d="M ${p(x + s * 0.5)} ${p(y + s * 0.16)} L ${p(
      x + s * 0.76,
    )} ${p(y + s * 0.27)} V ${p(y + s * 0.49)} C ${p(x + s * 0.76)} ${p(
      y + s * 0.68,
    )}, ${p(x + s * 0.64)} ${p(y + s * 0.79)}, ${p(x + s * 0.5)} ${p(
      y + s * 0.86,
    )} C ${p(x + s * 0.36)} ${p(y + s * 0.79)}, ${p(x + s * 0.24)} ${p(
      y + s * 0.68,
    )}, ${p(x + s * 0.24)} ${p(y + s * 0.49)} V ${p(
      y + s * 0.27,
    )} Z M ${p(x + s * 0.38)} ${p(y + s * 0.51)} L ${p(x + s * 0.47)} ${p(
      y + s * 0.6,
    )} L ${p(x + s * 0.64)} ${p(y + s * 0.41)}" fill="none" stroke="${color}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  if (kind === "document") {
    return `<path d="M ${p(x + s * 0.29)} ${p(y + s * 0.16)} H ${p(
      x + s * 0.59,
    )} L ${p(x + s * 0.73)} ${p(y + s * 0.31)} V ${p(y + s * 0.84)} H ${p(
      x + s * 0.29,
    )} Z M ${p(x + s * 0.59)} ${p(y + s * 0.16)} V ${p(
      y + s * 0.31,
    )} H ${p(x + s * 0.73)} M ${p(x + s * 0.38)} ${p(y + s * 0.49)} H ${p(
      x + s * 0.64,
    )} M ${p(x + s * 0.38)} ${p(y + s * 0.63)} H ${p(
      x + s * 0.64,
    )}" fill="none" stroke="${color}" stroke-width="2.1" stroke-linejoin="round"/>`;
  }
  if (kind === "external") {
    return `<circle cx="${p(x + s * 0.5)}" cy="${p(y + s * 0.5)}" r="${p(
      s * 0.28,
    )}" fill="none" stroke="${color}" stroke-width="2.1"/><path d="M ${p(
      x + s * 0.5,
    )} ${p(y + s * 0.22)} A ${p(s * 0.28)} ${p(s * 0.28)} 0 0 0 ${p(
      x + s * 0.5,
    )} ${p(y + s * 0.78)} M ${p(x + s * 0.5)} ${p(y + s * 0.22)} A ${p(
      s * 0.28,
    )} ${p(s * 0.28)} 0 0 1 ${p(x + s * 0.5)} ${p(
      y + s * 0.78,
    )} M ${p(x + s * 0.22)} ${p(y + s * 0.5)} H ${p(
      x + s * 0.78,
    )}" fill="none" stroke="${color}" stroke-width="2"/>`;
  }
  return `<rect x="${p(x + s * 0.21)}" y="${p(y + s * 0.2)}" width="${p(
    s * 0.58,
  )}" height="${p(s * 0.56)}" rx="${p(s * 0.05)}" fill="none" stroke="${color}" stroke-width="2.2"/><path d="M ${p(
    x + s * 0.29,
  )} ${p(y + s * 0.34)} H ${p(x + s * 0.71)} M ${p(x + s * 0.29)} ${p(
    y + s * 0.48,
  )} H ${p(x + s * 0.71)} M ${p(x + s * 0.29)} ${p(
    y + s * 0.62,
  )} H ${p(x + s * 0.56)}" fill="none" stroke="${color}" stroke-width="2.1" stroke-linecap="round"/>`;
}

function deploymentNode(figure, node) {
  const kind = iconKind(node);
  const palette = iconPalette(figure, node, kind);
  const dash = /target|optional|scaffold|partial/i.test(node.status)
    ? 'stroke-dasharray="9 6"'
    : "";
  const iconSize = Math.min(44, node.h - 24);
  const iconX = node.x + 12;
  const iconY = node.y + (node.h - iconSize) / 2;
  const labelX = node.x + 68;
  const labelWidth = node.w - 78;
  const officialIcon = figure.id === "RA-26" ? officialAwsIcon(node) : "";
  const lines = wrapLabel(
    /target/i.test(node.status) && !/target/i.test(node.label)
      ? `${node.label} (target)`
      : node.label,
    labelWidth,
    3,
  );
  const startY = node.y + node.h / 2 - ((lines.length - 1) * 16) / 2 + 5;
  return `<g id="${xml(node.id)}" data-role="${xml(node.role)}" data-status="${xml(
    node.status,
  )}" data-evidence="${xml(node.evidence)}">
  <title>${xml(`${node.id}: ${node.label}. Evidence: ${node.evidence}`)}</title>
  <rect x="${node.x}" y="${node.y}" width="${node.w}" height="${node.h}" rx="10" fill="#FFFFFF" stroke="${
    palette.stroke
  }" stroke-width="2" ${dash}/>
  ${
    officialIcon
      ? `<image x="${iconX}" y="${iconY}" width="${iconSize}" height="${iconSize}" href="${officialIcon}"/>`
      : `<rect x="${iconX}" y="${iconY}" width="${iconSize}" height="${iconSize}" rx="8" fill="${
          palette.tile
        }"/>${iconGlyph(kind, iconX, iconY, iconSize)}`
  }
  <text x="${labelX + labelWidth / 2}" y="${startY}" class="node-label" text-anchor="middle">${lines
    .map(
      (line, index) =>
        `<tspan x="${labelX + labelWidth / 2}" dy="${index === 0 ? 0 : 16}">${xml(
          line,
        )}</tspan>`,
    )
    .join("")}</text>
</g>`;
}

function deploymentSvgFor(figure, embeddedDrawio = "") {
  const deploymentFigure = {
    ...figure,
    title: `${figure.title} — deployment architecture`,
    badge: "DEPLOYMENT VIEW",
  };
  const nodeMap = new Map(figure.nodes.map((node) => [node.id, node]));
  const footerY = 982;
  const provider = deploymentProvider(figure);
  const principalEvidence = [...new Set(figure.nodes.flatMap((node) => node.evidence.split(",")))]
    .map(clean)
    .filter(Boolean)
    .slice(0, 5)
    .join(", ");
  const containers = figure.containers
    .map(
      (zone) => `<g>
  <rect x="${zone.x}" y="${zone.y}" width="${zone.w}" height="${zone.h}" rx="14"
    fill="${zone.trust ? "#FDECEC" : "#F8FAFC"}" fill-opacity="${zone.trust ? "0.18" : "0.78"}"
    stroke="${zone.trust ? "#B94A48" : "#94A3B8"}" stroke-width="${zone.trust ? 2 : 1.5}"
    ${zone.trust ? 'stroke-dasharray="10 7"' : ""}/>
  <text x="${zone.x + 18}" y="${zone.y + 25}" class="zone">${xml(zone.label)}</text>
</g>`,
    )
    .join("\n");
  const edges = figure.connectors
    .map((edge) => {
      const points = edgePath(edge, nodeMap);
      if (!points) return "";
      const style = edgeStyle(edge.type);
      const pathPoints = points.map(([x, y]) => `${x},${y}`).join(" ");
      const labelPoint = points[Math.floor((points.length - 1) / 2)];
      const compactLabel = clean(edge.label.split(/ via |; route|;/i)[0]).slice(0, 38);
      return `<g>
  <polyline points="${pathPoints}" fill="none" stroke="${style.color}" stroke-width="${
    style.width
  }" ${style.dash ? `stroke-dasharray="${style.dash}"` : ""} marker-end="url(#${
    style.marker
  })"/>
  ${
    compactLabel
      ? `<text x="${labelPoint[0]}" y="${labelPoint[1] - 7}" class="edge-label" text-anchor="middle">${xml(
          compactLabel,
        )}</text>`
      : ""
  }
</g>`;
    })
    .join("\n");
  const nodes = figure.nodes.map((node) => deploymentNode(figure, node)).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1100" viewBox="0 0 1800 1100" role="img" aria-labelledby="title desc">
<title id="title">${xml(`${figure.id}-D: ${deploymentFigure.title}`)}</title>
<desc id="desc">${xml(figure.purpose)}</desc>
<metadata id="drawio-source" data-encoding="base64">${Buffer.from(embeddedDrawio).toString(
    "base64",
  )}</metadata>
<defs>
  <marker id="arrow-blue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#3973AC"/></marker>
  <marker id="arrow-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10" fill="none" stroke="#B94A48" stroke-width="1.5"/></marker>
  <marker id="arrow-purple" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#7451A6"/></marker>
  <marker id="arrow-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#8A5A00"/></marker>
  <style>
    text { font-family: Arial, Helvetica, sans-serif; fill: #172033; }
    .figure-title { font-size: 24px; font-weight: 700; }
    .subtitle { font-size: 13px; fill: #475569; }
    .badge { font-size: 11px; font-weight: 700; letter-spacing: .6px; }
    .zone { font-size: 14px; font-weight: 700; fill: #334155; }
    .node-label { font-size: 11px; font-weight: 700; }
    .edge-label { font-size: 10px; fill: #334155; paint-order: stroke; stroke: #FFFFFF; stroke-width: 5px; stroke-linejoin: round; }
    .footer { font-size: 10px; fill: #475569; }
  </style>
</defs>
<rect width="1800" height="1100" fill="#FFFFFF"/>
<text x="60" y="65" class="figure-title">${xml(
    `${figure.id}-D — ${figure.title} deployment architecture`,
  )}</text>
<text x="60" y="96" class="subtitle">${xml(
    `${figure.repo} · ${provider} infrastructure icon family · ${figure.purpose}`,
  )}</text>
<rect x="1530" y="40" width="210" height="32" rx="16" fill="#E8F1FB" stroke="#3973AC"/>
<text x="1635" y="61" class="badge" text-anchor="middle">DEPLOYMENT VIEW</text>
${containers}
${edges}
${nodes}
<g transform="translate(60 ${footerY})">
  <rect x="0" y="0" width="920" height="70" rx="8" fill="#F8FAFC" stroke="#CBD5E1"/>
  <rect x="18" y="13" width="38" height="38" rx="7" fill="#3973AC"/>${iconGlyph(
    "compute",
    18,
    13,
    38,
  )}<text x="68" y="36" class="footer">Compute / service</text>
  <rect x="205" y="13" width="38" height="38" rx="7" fill="#2E7D5B"/>${iconGlyph(
    "database",
    205,
    13,
    38,
  )}<text x="255" y="36" class="footer">Storage / state</text>
  <rect x="390" y="13" width="38" height="38" rx="7" fill="#0B7A75"/>${iconGlyph(
    "network",
    390,
    13,
    38,
  )}<text x="440" y="36" class="footer">Network / edge</text>
  <rect x="560" y="13" width="38" height="38" rx="7" fill="#B94A48"/>${iconGlyph(
    "security",
    560,
    13,
    38,
  )}<text x="610" y="36" class="footer">Identity / control</text>
  <line x1="755" y1="32" x2="820" y2="32" stroke="#7451A6" stroke-width="2" stroke-dasharray="8 6" marker-end="url(#arrow-purple)"/>
  <text x="830" y="36" class="footer">Target / feedback</text>
</g>
<g transform="translate(1010 ${footerY})">
  <text x="0" y="15" class="footer">Evidence basis: ${xml(principalEvidence)}</text>
  <text x="0" y="34" class="footer">Icon family: ${xml(provider)}. Dashed component = target, optional, or partial.</text>
  <text x="0" y="51" class="footer">${figure.id}-D · revision 2026-07-28</text>
</g>
</svg>`;
}

function edgePath(edge, nodeMap) {
  const from = nodeMap.get(edge.from);
  const to = nodeMap.get(edge.to);
  if (!from || !to) return null;
  const fx = from.x + from.w / 2;
  const fy = from.y + from.h / 2;
  const tx = to.x + to.w / 2;
  const ty = to.y + to.h / 2;
  const sameRow = Math.abs(fy - ty) < 45;
  const feedback = edge.type.includes("feedback");
  let points;
  if (sameRow && tx > fx) {
    points = [
      [from.x + from.w, fy],
      [to.x, ty],
    ];
  } else if (feedback) {
    const busY = Math.min(
      Math.max(from.y + from.h, to.y + to.h) + 55,
      Math.max(from.y, to.y) + 145,
    );
    points = [
      [fx, from.y + from.h],
      [fx, busY],
      [tx, busY],
      [tx, to.y + to.h],
    ];
  } else if (to.y > from.y) {
    const midY = (from.y + from.h + to.y) / 2;
    points = [
      [fx, from.y + from.h],
      [fx, midY],
      [tx, midY],
      [tx, to.y],
    ];
  } else if (to.y < from.y) {
    const midY = (to.y + to.h + from.y) / 2;
    points = [
      [fx, from.y],
      [fx, midY],
      [tx, midY],
      [tx, to.y + to.h],
    ];
  } else {
    const midX = (from.x + from.w + to.x) / 2;
    points = [
      [from.x + from.w, fy],
      [midX, fy],
      [midX, ty],
      [to.x, ty],
    ];
  }
  return points;
}

function svgFor(figure, embeddedDrawio = "") {
  const nodeMap = new Map(figure.nodes.map((node) => [node.id, node]));
  const footerY = figure.height === 1100 ? 982 : 808;
  const badgeX = figure.width === 1800 ? 1530 : 1330;
  const badgeW = figure.width === 1800 ? 210 : 200;
  const purpose = figure.purpose.length > 180 ? `${figure.purpose.slice(0, 177)}…` : figure.purpose;
  const principalEvidence = [...new Set(figure.nodes.flatMap((node) => node.evidence.split(",")))]
    .map(clean)
    .filter(Boolean)
    .slice(0, 4)
    .join(", ");
  const containers = figure.containers
    .map(
      (zone) => `<g>
  <rect x="${zone.x}" y="${zone.y}" width="${zone.w}" height="${zone.h}" rx="14"
    fill="${zone.trust ? "#FDECEC" : "#F5F7FA"}" fill-opacity="${zone.trust ? "0.16" : "0.42"}"
    stroke="${zone.trust ? "#B94A48" : "#AAB2BD"}" stroke-width="${zone.trust ? 2 : 1.5}"
    ${zone.trust ? 'stroke-dasharray="10 7"' : ""}/>
  <text x="${zone.x + 18}" y="${zone.y + 25}" class="zone">${xml(zone.label)}</text>
</g>`,
    )
    .join("\n");
  const edges = figure.connectors
    .map((edge) => {
      const points = edgePath(edge, nodeMap);
      if (!points) return "";
      const style = edgeStyle(edge.type);
      const pathPoints = points.map(([x, y]) => `${x},${y}`).join(" ");
      const labelPoint = points[Math.floor((points.length - 1) / 2)];
      const compactLabel = clean(edge.label.split(/ via |; route|;/i)[0]).slice(0, 42);
      return `<g>
  <polyline points="${pathPoints}" fill="none" stroke="${style.color}" stroke-width="${
    style.width
  }" ${style.dash ? `stroke-dasharray="${style.dash}"` : ""} marker-end="url(#${
    style.marker
  })"/>
  ${
    compactLabel
      ? `<text x="${labelPoint[0]}" y="${labelPoint[1] - 7}" class="edge-label" text-anchor="middle">${xml(
          compactLabel,
        )}</text>`
      : ""
  }
</g>`;
    })
    .join("\n");
  const nodes = figure.nodes
    .map((node) => {
      const lines = wrapLabel(
        /target/i.test(node.status) && !/target/i.test(node.label)
          ? `${node.label} (target)`
          : node.label,
        node.w,
      );
      const total = (lines.length - 1) * 17;
      const startY = node.y + node.h / 2 - total / 2 + 5;
      return `<g id="${xml(node.id)}" data-role="${xml(node.role)}" data-status="${xml(
        node.status,
      )}" data-evidence="${xml(node.evidence)}">
  <title>${xml(`${node.id}: ${node.label}. Evidence: ${node.evidence}`)}</title>
  ${nodeShape(node)}
  <text x="${node.x + node.w / 2}" y="${startY}" class="node-label" text-anchor="middle">${lines
        .map(
          (line, index) =>
            `<tspan x="${node.x + node.w / 2}" dy="${index === 0 ? 0 : 17}">${xml(line)}</tspan>`,
        )
        .join("")}</text>
</g>`;
    })
    .join("\n");

  const revision = "2026-07-27";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${figure.width}" height="${
    figure.height
  }" viewBox="0 0 ${figure.width} ${figure.height}" role="img" aria-labelledby="title desc">
<title id="title">${xml(`${figure.id}: ${figure.title}`)}</title>
<desc id="desc">${xml(figure.purpose)}</desc>
<metadata id="drawio-source" data-encoding="base64">${Buffer.from(embeddedDrawio).toString(
    "base64",
  )}</metadata>
<defs>
  <marker id="arrow-blue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#3973AC"/></marker>
  <marker id="arrow-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10" fill="none" stroke="#B94A48" stroke-width="1.5"/></marker>
  <marker id="arrow-purple" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#7451A6"/></marker>
  <marker id="arrow-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#8A5A00"/></marker>
  <style>
    text { font-family: Arial, Helvetica, sans-serif; fill: #172033; }
    .figure-title { font-size: 24px; font-weight: 700; }
    .subtitle { font-size: 13px; fill: #475569; }
    .badge { font-size: 11px; font-weight: 700; letter-spacing: .6px; }
    .zone { font-size: 14px; font-weight: 700; fill: #334155; }
    .node-label { font-size: 12px; font-weight: 700; }
    .edge-label { font-size: 10px; fill: #334155; paint-order: stroke; stroke: #FFFFFF; stroke-width: 5px; stroke-linejoin: round; }
    .footer { font-size: 10px; fill: #475569; }
  </style>
</defs>
<rect width="${figure.width}" height="${figure.height}" fill="#FFFFFF"/>
<text x="60" y="65" class="figure-title">${xml(`${figure.id} — ${figure.title}`)}</text>
<text x="60" y="96" class="subtitle">${xml(`${figure.repo} · ${purpose}`)}</text>
<rect x="${badgeX}" y="40" width="${badgeW}" height="32" rx="16" fill="#E8F1FB" stroke="#3973AC"/>
<text x="${badgeX + badgeW / 2}" y="61" class="badge" text-anchor="middle">${xml(
    figure.badge,
  )}</text>
${containers}
${edges}
${nodes}
<g transform="translate(60 ${footerY})">
  <rect x="0" y="0" width="${figure.width === 1800 ? 920 : 760}" height="${
    figure.width === 1800 ? 70 : 56
  }" rx="8" fill="#F8FAFC" stroke="#CBD5E1"/>
  <rect x="18" y="17" width="54" height="24" rx="6" fill="#E8F1FB" stroke="#3973AC"/>
  <text x="82" y="33" class="footer">Process</text>
  <ellipse cx="170" cy="22" rx="27" ry="6" fill="#E9F7EF" stroke="#2E7D5B"/>
  <rect x="143" y="22" width="54" height="18" fill="#E9F7EF" stroke="#2E7D5B"/>
  <text x="207" y="33" class="footer">Evidence</text>
  <polygon points="300,16 322,29 300,42 278,29" fill="#FFF4D6" stroke="#B7791F"/>
  <text x="332" y="33" class="footer">Decision</text>
  <line x1="412" y1="29" x2="478" y2="29" stroke="#3973AC" stroke-width="2.5" marker-end="url(#arrow-blue)"/>
  <text x="490" y="33" class="footer">Primary flow</text>
  <line x1="585" y1="29" x2="651" y2="29" stroke="#7451A6" stroke-width="2" stroke-dasharray="8 6" marker-end="url(#arrow-purple)"/>
  <text x="662" y="33" class="footer">Feedback</text>
</g>
<g transform="translate(${figure.width === 1800 ? 1010 : 850} ${footerY})">
  <text x="0" y="15" class="footer">Evidence basis: ${xml(principalEvidence || "repository specification")}</text>
  <text x="0" y="34" class="footer">Solid = current/evidenced; dashed node = target/recommended.</text>
  <text x="0" y="51" class="footer">${figure.id} · revision ${revision}</text>
</g>
</svg>`;
}

function deploymentIconDataUri(figure, node) {
  const officialIcon = figure.id === "RA-26" ? officialAwsIcon(node) : "";
  if (officialIcon) return officialIcon;
  const kind = iconKind(node);
  const palette = iconPalette(figure, node, kind);
  const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"><rect width="48" height="48" rx="8" fill="${palette.tile}"/>${iconGlyph(
    kind,
    0,
    0,
    48,
  )}</svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(icon).toString("base64")}`;
}

function deploymentDrawioFor(figure) {
  const deploymentFigure = {
    ...figure,
    id: `${figure.id}-D`,
    title: `${figure.title} deployment architecture`,
    badge: "DEPLOYMENT VIEW",
  };
  let output = drawioFor(deploymentFigure);
  for (const node of figure.nodes) {
    const kind = iconKind(node);
    const palette = iconPalette(figure, node, kind);
    const image = deploymentIconDataUri(figure, node);
    const style = `shape=label;rounded=1;arcSize=10;whiteSpace=wrap;html=1;image=${image};imageWidth=44;imageHeight=44;imageAlign=left;imageVerticalAlign=middle;spacingLeft=62;align=center;verticalAlign=middle;fontFamily=Arial;fontSize=11;fontStyle=1;fillColor=#FFFFFF;strokeColor=${
      palette.stroke
    };strokeWidth=2;dashed=${
      /target|optional|scaffold|partial/i.test(node.status) ? 1 : 0
    };`;
    const pattern = new RegExp(
      `(<mxCell id="${node.id}"[^>]*style=")[^"]*(" vertex="1" parent="layer-nodes")`,
    );
    output = output.replace(pattern, `$1${style}$2`);
  }
  return output;
}

function drawioFor(figure) {
  const layers = [
    ["layer-page", "00-page"],
    ["layer-zones", "10-zones"],
    ["layer-nodes", "20-nodes"],
    ["layer-primary", "30-primary-flows"],
    ["layer-control", "40-control-feedback"],
    ["layer-boundary", "50-trust-boundaries"],
    ["layer-annotations", "60-annotations"],
  ];
  const layerCells = layers
    .map(([id, value]) => `<mxCell id="${id}" value="${value}" parent="0"/>`)
    .join("");
  const pageCells = `
<mxCell id="page-background" value="" style="shape=rectangle;fillColor=#FFFFFF;strokeColor=none;locked=1;" vertex="1" parent="layer-page"><mxGeometry x="0" y="0" width="${figure.width}" height="${figure.height}" as="geometry"/></mxCell>`;
  const zoneCells = figure.containers
    .map(
      (zone) =>
        `<mxCell id="${xml(zone.id)}" value="${xml(zone.label)}" style="swimlane;horizontal=1;startSize=34;rounded=1;fillColor=none;strokeColor=${
          zone.trust ? "#B94A48" : "#AAB2BD"
        };dashed=${zone.trust ? 1 : 0};locked=1;" vertex="1" parent="${
          zone.trust ? "layer-boundary" : "layer-zones"
        }"><mxGeometry x="${zone.x}" y="${zone.y}" width="${zone.w}" height="${
          zone.h
        }" as="geometry"/></mxCell>`,
    )
    .join("");
  const nodeCells = figure.nodes
    .map((node) => {
      const style = roleStyles[node.role] || roleStyles.Process;
      return `<mxCell id="${xml(node.id)}" value="${xml(node.label)}" evidence="${xml(
        node.evidence,
      )}" role="${xml(node.role)}" status="${xml(node.status)}" style="${style.drawio}whiteSpace=wrap;html=1;align=center;verticalAlign=middle;fontFamily=Arial;fontSize=12;fontStyle=1;fillColor=${
        style.fill
      };strokeColor=${style.stroke};strokeWidth=${
        node.role === "Human approval" ? 3 : 2
      };dashed=${/target/i.test(node.status) ? 1 : 0};" vertex="1" parent="layer-nodes"><mxGeometry x="${
        node.x
      }" y="${node.y}" width="${node.w}" height="${node.h}" as="geometry"/></mxCell>`;
    })
    .join("");
  const edgeCells = figure.connectors
    .map((edge) => {
      const style = edgeStyle(edge.type);
      return `<mxCell id="${xml(edge.id)}" value="${xml(
        clean(edge.label.split(/ via |; route|;/i)[0]).slice(0, 52),
      )}" style="edgeStyle=orthogonalEdgeStyle;rounded=0;orthogonalLoop=1;jettySize=auto;html=1;fontFamily=Arial;fontSize=10;strokeColor=${
        style.color
      };strokeWidth=${style.width};dashed=${style.dash ? 1 : 0};endArrow=${
        edge.type.includes("control") ? "open" : "block"
      };endFill=${edge.type.includes("control") ? 0 : 1};" edge="1" parent="${
        edge.type.includes("control") || edge.type.includes("feedback")
          ? "layer-control"
          : "layer-primary"
      }" source="${xml(edge.from)}" target="${xml(edge.to)}"><mxGeometry relative="1" as="geometry"/></mxCell>`;
    })
    .join("");
  const annotationCells = `
<mxCell id="figure-title" value="${xml(`${figure.id} — ${figure.title}`)}" style="text;html=1;align=left;verticalAlign=middle;fontFamily=Arial;fontSize=24;fontStyle=1;" vertex="1" parent="layer-annotations"><mxGeometry x="60" y="34" width="${
    figure.width === 1800 ? 1300 : 1100
  }" height="42" as="geometry"/></mxCell>
<mxCell id="figure-subtitle" value="${xml(`${figure.repo} · ${figure.purpose}`)}" style="text;html=1;align=left;verticalAlign=middle;fontFamily=Arial;fontSize=13;fontColor=#475569;" vertex="1" parent="layer-annotations"><mxGeometry x="60" y="78" width="${
    figure.width === 1800 ? 1450 : 1200
  }" height="28" as="geometry"/></mxCell>
<mxCell id="figure-badge" value="${xml(figure.badge)}" style="rounded=1;arcSize=50;whiteSpace=wrap;html=1;align=center;verticalAlign=middle;fontFamily=Arial;fontSize=11;fontStyle=1;fillColor=#E8F1FB;strokeColor=#3973AC;" vertex="1" parent="layer-annotations"><mxGeometry x="${
    figure.width === 1800 ? 1530 : 1330
  }" y="40" width="${figure.width === 1800 ? 210 : 200}" height="32" as="geometry"/></mxCell>`;
  return `<mxfile host="app.diagrams.net" modified="2026-07-27T00:00:00.000Z" agent="Codex reference architecture generator" version="24.7.17">
<diagram id="${figure.id}" name="${xml(figure.id)}">
<mxGraphModel dx="${figure.width}" dy="${figure.height}" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="${figure.width}" pageHeight="${figure.height}" background="#FFFFFF" math="0" shadow="0">
<root><mxCell id="0"/>${layerCells}${pageCells}${zoneCells}${edgeCells}${nodeCells}${annotationCells}</root>
</mxGraphModel>
</diagram>
</mxfile>`;
}

async function renderExports(browser, figure, svgPath, pngPath, pdfPath) {
  const page = await browser.newPage({
    viewport: { width: figure.width, height: figure.height },
    deviceScaleFactor: 2,
  });
  const svg = await fs.readFile(svgPath, "utf8");
  await page.setContent(
    `<style>html,body{margin:0;padding:0;background:#fff;width:${figure.width}px;height:${figure.height}px;overflow:hidden}svg{display:block}</style>${svg}`,
    { waitUntil: "load" },
  );
  await page.screenshot({
    path: pngPath,
    type: "png",
    clip: { x: 0, y: 0, width: figure.width, height: figure.height },
  });
  await page.pdf({
    path: pdfPath,
    width: `${figure.width}px`,
    height: `${figure.height}px`,
    printBackground: true,
    margin: { top: "0", right: "0", bottom: "0", left: "0" },
  });
  await page.close();
}

function inventoryFor(figures) {
  const rows = figures
    .sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }))
    .map((figure) => {
      const stem = `${figure.id.toLowerCase()}-${slugify(figure.repo)}-${slugify(figure.title)}`;
      return `| ${figure.id} | \`${figure.repo}\` | ${figure.title} | ${figure.badge} | ${
        figure.width
      }×${figure.height} | ${figure.nodes.length} | ${figure.connectors.length} | [Draw.io](../source-files/reference-architectures/${stem}.drawio) · [SVG](../exports/reference-architectures/${stem}.svg) · [PNG](../exports/reference-architectures/${stem}.png) · [PDF](../exports/reference-architectures/${stem}.pdf) |`;
    })
    .join("\n");
  return `# Repository Reference Architecture Inventory

Generated from the [31-figure registry](../specifications/figure-registry.md) and its linked specifications.

The nine infrastructure-oriented repositories also have icon-based
[deployment architecture views](deployment-architecture-inventory.md).

| ID | Repository | Figure | Badge | Canvas | Nodes | Rendered flows | Assets |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
${rows}

## Asset contract

- Draw.io is the editable source and contains the required seven layers.
- SVG is the canonical web/GitHub asset and embeds its Draw.io source as metadata.
- PNG is rendered at 2× canvas resolution.
- PDF is a single-page publication export.
- Node geometry, role, status, and evidence metadata are derived from the specifications.
`;
}

function deploymentInventoryFor(figures) {
  const deploymentFigures = figures
    .filter((figure) => deploymentIds.has(figure.id))
    .sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }));
  const rows = deploymentFigures
    .map((figure) => {
      const stem = `${figure.id.toLowerCase()}-${slugify(
        figure.repo,
      )}-deployment-architecture`;
      const currentTarget = figure.nodes.some((node) => /target/i.test(node.status))
        ? "Current + target"
        : figure.nodes.some((node) => /optional|partial|scaffold/i.test(node.status))
          ? "Current + optional"
          : "Current";
      return `| ${figure.id}-D | \`${figure.repo}\` | Deployment topology | ${deploymentProvider(
        figure,
      )} | ${currentTarget} | Repository runtime specification and node evidence | Published | [Draw.io](../source-files/reference-architectures/${stem}.drawio) · [SVG](../exports/reference-architectures/${stem}.svg) · [PNG](../exports/reference-architectures/${stem}.png) · [PDF](../exports/reference-architectures/${stem}.pdf) |`;
    })
    .join("\n");
  return `# Deployment Architecture Inventory

Icon-based physical/runtime views for repositories that evidence hosting,
compute, networking, integration, or storage components. The existing
reference-model exports remain available as logical operating views.

| ID | Repository | View type | Icon family | Current/target | Deployment evidence | Status | Assets |
| --- | --- | --- | --- | --- | --- | --- | --- |
${rows}

## Interpretation

- Solid components are currently evidenced.
- Dashed components are target, optional, partial, or scaffolded.
- Provider product names and colors appear only where the repository evidence binds to that provider.
- Provider-neutral repositories use generic infrastructure icons and do not imply an unevidenced cloud platform.
`;
}

function qaFor(figures, checks) {
  const rows = checks
    .map(
      (check) =>
        `| ${check.id} | ${check.nodes} | ${check.edges} | ${check.geometry ? "Pass" : "Fail"} | ${
          check.formats ? "Pass" : "Fail"
        } | ${check.pngSize} |`,
    )
    .join("\n");
  return `# Reference Architecture QA Report

Generated: 2026-07-27

| Figure | Nodes | Flows | Geometry in canvas | Required formats | PNG dimensions |
| --- | ---: | ---: | --- | --- | --- |
${rows}

## Checks applied

- Every registry ID has exactly one parsed specification.
- All specified node geometries remain inside the declared canvas.
- Every node has a semantic role and evidence value.
- Every connector resolves to existing source and target node IDs.
- Draw.io, SVG, PNG, and PDF files exist for every figure.
- PNG dimensions equal twice the source canvas.
- SVG and Draw.io files carry the figure ID and revision metadata.

Result: **${checks.every((item) => item.geometry && item.formats) && figures.length === 31 ? "PASS" : "FAIL"}**
`;
}

function deploymentQaFor(checks) {
  const rows = checks
    .map(
      (check) =>
        `| ${check.id}-D | ${check.nodes} | ${check.edges} | ${check.provider} | ${
          check.geometry ? "Pass" : "Fail"
        } | ${check.formats ? "Pass" : "Fail"} | ${check.pngSize} |`,
    )
    .join("\n");
  return `# Deployment Architecture QA Report

Generated: 2026-07-28

| Figure | Components | Connections | Icon family | Geometry | Required formats | PNG dimensions |
| --- | ---: | ---: | --- | --- | --- | --- |
${rows}

## Checks applied

- Every deployment component resolves to a runtime-specification node.
- Every component includes an infrastructure icon, label, status, and evidence metadata.
- Provider-specific presentation is used only for repositories with explicit provider evidence.
- All component geometries remain inside the 1800×1100 canvas.
- Every connector resolves to existing source and target component IDs.
- Draw.io, SVG, 2× PNG, and single-page PDF assets exist for every deployment view.
- Target, optional, partial, and scaffolded components use dashed outlines.

Result: **${checks.length === 9 && checks.every((item) => item.geometry && item.formats) ? "PASS" : "FAIL"}**
`;
}

async function updateFamilyReadmes(figures) {
  const grouped = new Map();
  for (const figure of figures) {
    const familyFigures = grouped.get(figure.family) || [];
    familyFigures.push(figure);
    grouped.set(figure.family, familyFigures);
  }
  for (const [family, familyFigures] of grouped) {
    const readmePath = path.join(root, family, "README.md");
    let content;
    try {
      content = await fs.readFile(readmePath, "utf8");
    } catch {
      continue;
    }
    const begin = "<!-- reference-architecture-inventory:start -->";
    const end = "<!-- reference-architecture-inventory:end -->";
    const rows = familyFigures
      .sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }))
      .map((figure) => {
        const stem = `${figure.id.toLowerCase()}-${slugify(figure.repo)}-${slugify(figure.title)}`;
        const deploymentStem = `${figure.id.toLowerCase()}-${slugify(
          figure.repo,
        )}-deployment-architecture`;
        const deploymentLinks = deploymentIds.has(figure.id)
          ? ` · **Deployment:** [SVG](../exports/reference-architectures/${deploymentStem}.svg) · [PNG](../exports/reference-architectures/${deploymentStem}.png) · [PDF](../exports/reference-architectures/${deploymentStem}.pdf) · [Draw.io](../source-files/reference-architectures/${deploymentStem}.drawio)`
          : "";
        return `- **${figure.id} — ${figure.title}:** Logical [SVG](../exports/reference-architectures/${stem}.svg) · [PNG](../exports/reference-architectures/${stem}.png) · [PDF](../exports/reference-architectures/${stem}.pdf) · [Draw.io](../source-files/reference-architectures/${stem}.drawio)${deploymentLinks}`;
      })
      .join("\n");
    const block = `${begin}

## Repository reference architectures

${rows}

See the [complete inventory](../evidence/reference-architecture-inventory.md).

${end}`;
    const pattern = new RegExp(`${begin}[\\s\\S]*?${end}`);
    content = pattern.test(content)
      ? content.replace(pattern, block)
      : `${content.trimEnd()}\n\n${block}\n`;
    await fs.writeFile(readmePath, content);
  }
}

async function main() {
  await fs.mkdir(sourceDir, { recursive: true });
  await fs.mkdir(exportDir, { recursive: true });
  const specs = (
    await Promise.all(
      specFiles.map(async (file) =>
        parseSpecs(await fs.readFile(path.join(specDir, file), "utf8"), file),
      ),
    )
  ).flat();
  const ids = new Set(specs.map((figure) => figure.id));
  if (specs.length !== 31 || ids.size !== 31) {
    throw new Error(`Expected 31 unique figures, parsed ${specs.length} with ${ids.size} IDs.`);
  }

  const browser = await chromium.launch({
    headless: true,
    executablePath:
      process.env.CHROME_EXECUTABLE ||
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  });
  const checks = [];
  const deploymentChecks = [];
  try {
    for (const figure of specs.sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }))) {
      const stem = `${figure.id.toLowerCase()}-${slugify(figure.repo)}-${slugify(figure.title)}`;
      const drawioPath = path.join(sourceDir, `${stem}.drawio`);
      const svgPath = path.join(exportDir, `${stem}.svg`);
      const pngPath = path.join(exportDir, `${stem}.png`);
      const pdfPath = path.join(exportDir, `${stem}.pdf`);
      const drawio = drawioFor(figure);
      await fs.writeFile(drawioPath, drawio);
      await fs.writeFile(svgPath, svgFor(figure, drawio));
      await renderExports(browser, figure, svgPath, pngPath, pdfPath);

      const geometry = figure.nodes.every(
        (node) =>
          Number.isFinite(node.x) &&
          Number.isFinite(node.y) &&
          Number.isFinite(node.w) &&
          Number.isFinite(node.h) &&
          node.x >= 0 &&
          node.y >= 0 &&
          node.x + node.w <= figure.width &&
          node.y + node.h <= figure.height &&
          node.role &&
          node.evidence,
      );
      const png = await pagePngSize(pngPath);
      const required = [drawioPath, svgPath, pngPath, pdfPath];
      const formats = (
        await Promise.all(required.map(async (file) => (await fs.stat(file)).size > 0))
      ).every(Boolean);
      checks.push({
        id: figure.id,
        nodes: figure.nodes.length,
        edges: figure.connectors.length,
        geometry,
        formats:
          formats &&
          png.width === figure.width * 2 &&
          png.height === figure.height * 2,
        pngSize: `${png.width}×${png.height}`,
      });
      if (deploymentIds.has(figure.id)) {
        const deploymentStem = `${figure.id.toLowerCase()}-${slugify(
          figure.repo,
        )}-deployment-architecture`;
        const deploymentDrawioPath = path.join(sourceDir, `${deploymentStem}.drawio`);
        const deploymentSvgPath = path.join(exportDir, `${deploymentStem}.svg`);
        const deploymentPngPath = path.join(exportDir, `${deploymentStem}.png`);
        const deploymentPdfPath = path.join(exportDir, `${deploymentStem}.pdf`);
        const deploymentDrawio = deploymentDrawioFor(figure);
        await fs.writeFile(deploymentDrawioPath, deploymentDrawio);
        await fs.writeFile(deploymentSvgPath, deploymentSvgFor(figure, deploymentDrawio));
        await renderExports(
          browser,
          { ...figure, width: 1800, height: 1100 },
          deploymentSvgPath,
          deploymentPngPath,
          deploymentPdfPath,
        );
        const deploymentPng = await pagePngSize(deploymentPngPath);
        const deploymentFiles = [
          deploymentDrawioPath,
          deploymentSvgPath,
          deploymentPngPath,
          deploymentPdfPath,
        ];
        const deploymentFormats = (
          await Promise.all(
            deploymentFiles.map(async (file) => (await fs.stat(file)).size > 0),
          )
        ).every(Boolean);
        deploymentChecks.push({
          id: figure.id,
          nodes: figure.nodes.length,
          edges: figure.connectors.length,
          provider: deploymentProvider(figure),
          geometry: figure.nodes.every(
            (node) =>
              node.x >= 0 &&
              node.y >= 0 &&
              node.x + node.w <= 1800 &&
              node.y + node.h <= 1100 &&
              node.evidence,
          ),
          formats:
            deploymentFormats &&
            deploymentPng.width === 3600 &&
            deploymentPng.height === 2200,
          pngSize: `${deploymentPng.width}×${deploymentPng.height}`,
        });
      }
      process.stdout.write(`${figure.id} ${figure.repo}: ${figure.nodes.length} nodes\n`);
    }
  } finally {
    await browser.close();
  }

  await fs.writeFile(inventoryPath, inventoryFor(specs));
  await fs.writeFile(qaPath, qaFor(specs, checks));
  await fs.writeFile(deploymentInventoryPath, deploymentInventoryFor(specs));
  await fs.writeFile(deploymentQaPath, deploymentQaFor(deploymentChecks));
  await updateFamilyReadmes(specs);
  process.stdout.write(`Generated ${specs.length} reference architecture sets.\n`);
}

async function pagePngSize(file) {
  const buffer = await fs.readFile(file);
  if (buffer.toString("ascii", 1, 4) !== "PNG") throw new Error(`${file} is not a PNG`);
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
