import { useMemo } from 'react';
import type { WorkflowGraph, WorkflowNode, NodeType } from '../../../domain/types';

// ── Layout constants ──────────────────────────────────────────────
const NW = 160;   // rect node width
const NH = 50;    // rect node height
const CR = 26;    // circle radius (start / end)
const DW = 70;    // diamond half-width
const DH = 38;    // diamond half-height
const V  = 130;   // vertical step between level centres
const HS = 220;   // horizontal step between column centres
const PAD = 56;   // canvas padding

type Pos = { x: number; y: number };

// ── Style per node type ───────────────────────────────────────────
const STYLE: Record<NodeType, { fill: string; stroke: string; text: string }> = {
  start:    { fill: '#dcfce7', stroke: '#16a34a', text: '#15803d' },
  end:      { fill: '#fee2e2', stroke: '#dc2626', text: '#b91c1c' },
  process:  { fill: '#dbeafe', stroke: '#3b82f6', text: '#1d4ed8' },
  decision: { fill: '#ffedd5', stroke: '#f97316', text: '#9a3412' },
  data:     { fill: '#ede9fe', stroke: '#8b5cf6', text: '#5b21b6' },
};

const LEGEND: { type: NodeType; label: string }[] = [
  { type: 'start',    label: 'Start' },
  { type: 'end',      label: 'End' },
  { type: 'process',  label: 'Process' },
  { type: 'decision', label: 'Decision' },
  { type: 'data',     label: 'Data / I/O' },
];

// ── Layout algorithm (longest-path BFS for proper layering) ───────
function computeLayout(graph: WorkflowGraph) {
  const { nodes, edges } = graph;

  const succ = new Map<string, string[]>();
  const pred = new Map<string, string[]>();
  for (const n of nodes) { succ.set(n.id, []); pred.set(n.id, []); }
  for (const e of edges) {
    succ.get(e.from)?.push(e.to);
    pred.get(e.to)?.push(e.from);
  }

  // Assign levels via longest-path relaxation
  const level = new Map<string, number>();
  const queue: string[] = [];
  for (const n of nodes) {
    if ((pred.get(n.id)?.length ?? 0) === 0) {
      level.set(n.id, 0);
      queue.push(n.id);
    }
  }
  let iterations = 0;
  while (queue.length > 0 && iterations++ < 10000) {
    const id = queue.shift()!;
    const cur = level.get(id) ?? 0;
    for (const next of succ.get(id) ?? []) {
      if ((level.get(next) ?? -1) < cur + 1) {
        level.set(next, cur + 1);
        queue.push(next);
      }
    }
  }
  for (const n of nodes) if (!level.has(n.id)) level.set(n.id, 0);

  // Group by level
  const byLevel = new Map<number, string[]>();
  for (const [id, lvl] of level) {
    if (!byLevel.has(lvl)) byLevel.set(lvl, []);
    byLevel.get(lvl)!.push(id);
  }

  // Assign x/y
  const pos = new Map<string, Pos>();
  const maxLvl = Math.max(...level.values(), 0);
  for (let lvl = 0; lvl <= maxLvl; lvl++) {
    const ids = byLevel.get(lvl) ?? [];
    for (let i = 0; i < ids.length; i++) {
      pos.set(ids[i], {
        x: (i - (ids.length - 1) / 2) * HS,
        y: lvl * V,
      });
    }
  }

  // Normalise to positive space
  const xs = [...pos.values()].map(p => p.x);
  const ys = [...pos.values()].map(p => p.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const maxY = Math.max(...ys);
  const offX = -minX + PAD + NW / 2;
  const offY = PAD + CR;

  const norm = new Map<string, Pos>();
  for (const [id, p] of pos) norm.set(id, { x: p.x + offX, y: p.y + offY });

  return {
    pos: norm,
    width:  Math.max(maxX - minX + NW + PAD * 2, 320),
    height: maxY + offY + CR + PAD,
  };
}

// ── Connection-point helpers ──────────────────────────────────────
function pts(cx: number, cy: number, type: NodeType) {
  if (type === 'start' || type === 'end')
    return { top: { x: cx, y: cy - CR }, bot: { x: cx, y: cy + CR }, left: { x: cx - CR, y: cy }, right: { x: cx + CR, y: cy } };
  if (type === 'decision')
    return { top: { x: cx, y: cy - DH }, bot: { x: cx, y: cy + DH }, left: { x: cx - DW, y: cy }, right: { x: cx + DW, y: cy } };
  return { top: { x: cx, y: cy - NH / 2 }, bot: { x: cx, y: cy + NH / 2 }, left: { x: cx - NW / 2, y: cy }, right: { x: cx + NW / 2, y: cy } };
}

// ── Text-wrap helper (rough 5.5 px per char) ──────────────────────
function wrap(text: string, maxPx: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    const test = cur ? `${cur} ${w}` : w;
    if (test.length * 5.5 > maxPx && cur) { lines.push(cur); cur = w; }
    else cur = test;
  }
  if (cur) lines.push(cur);
  return lines;
}

// ── Node SVG element ──────────────────────────────────────────────
function NodeEl({ node, pos }: { node: WorkflowNode; pos: Pos }) {
  const { x, y } = pos;
  const s = STYLE[node.type];
  const LH = 14;

  if (node.type === 'start' || node.type === 'end') {
    const lines = wrap(node.label, CR * 2);
    return (
      <g className="cursor-default">
        {node.description && <title>{node.description}</title>}
        <circle cx={x} cy={y} r={CR} fill={s.fill} stroke={s.stroke} strokeWidth="2" />
        {node.type === 'end' && <circle cx={x} cy={y} r={CR - 5} fill="none" stroke={s.stroke} strokeWidth="1.5" opacity="0.5" />}
        {lines.map((l, i) => (
          <text key={i} x={x} y={y - (lines.length - 1) * LH / 2 + i * LH + 4}
            textAnchor="middle" fill={s.text} fontSize="9" fontWeight="700">{l}</text>
        ))}
      </g>
    );
  }

  if (node.type === 'decision') {
    const lines = wrap(node.label, DW * 1.6);
    const pts_str = `${x},${y - DH} ${x + DW},${y} ${x},${y + DH} ${x - DW},${y}`;
    return (
      <g className="cursor-default">
        {node.description && <title>{node.description}</title>}
        <polygon points={pts_str} fill={s.fill} stroke={s.stroke} strokeWidth="2" />
        {lines.map((l, i) => (
          <text key={i} x={x} y={y - (lines.length - 1) * LH / 2 + i * LH + 4}
            textAnchor="middle" fill={s.text} fontSize="9" fontWeight="600">{l}</text>
        ))}
      </g>
    );
  }

  // process / data
  const lines = wrap(node.label, NW - 24);
  const dashed = node.type === 'data';
  return (
    <g className="cursor-default">
      {node.description && <title>{node.description}</title>}
      <rect x={x - NW / 2} y={y - NH / 2} width={NW} height={NH}
        rx="8" fill={s.fill} stroke={s.stroke} strokeWidth="2"
        strokeDasharray={dashed ? '5,3' : undefined} />
      {/* left accent bar */}
      <rect x={x - NW / 2} y={y - NH / 2} width="4" height={NH}
        rx="8" fill={s.stroke} opacity="0.6" />
      {lines.map((l, i) => (
        <text key={i} x={x + 2} y={y - (lines.length - 1) * LH / 2 + i * LH + 4}
          textAnchor="middle" fill={s.text} fontSize="10" fontWeight="600"
          fontStyle={dashed ? 'italic' : 'normal'}>{l}</text>
      ))}
    </g>
  );
}

// ── Main component ────────────────────────────────────────────────
export default function WorkflowDiagram({ workflow }: { workflow: WorkflowGraph }) {
  const layout = useMemo(() => computeLayout(workflow), [workflow]);
  const nodeMap = useMemo(() => new Map(workflow.nodes.map(n => [n.id, n])), [workflow.nodes]);

  return (
    <div className="p-6 bg-white border rounded-xl shadow-sm space-y-4">
      {/* Header */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center">
          <svg className="w-5 h-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-900">Workflow Diagram</h3>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-x-4 gap-y-2">
        {LEGEND.map(({ type, label }) => {
          const s = STYLE[type];
          return (
            <div key={type} className="flex items-center gap-1.5 text-xs text-gray-600">
              <div className="w-3.5 h-3.5 rounded-sm border-2"
                style={{ background: s.fill, borderColor: s.stroke }} />
              {label}
            </div>
          );
        })}
      </div>

      {/* Diagram canvas */}
      <div className="overflow-auto rounded-xl border border-slate-100 bg-slate-50">
        <svg
          width={layout.width}
          height={layout.height}
          viewBox={`0 0 ${layout.width} ${layout.height}`}
          className="min-w-full block"
        >
          <defs>
            <marker id="wf-arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <path d="M0,0 L10,3.5 L0,7 Z" fill="#94a3b8" />
            </marker>
          </defs>

          {/* Grid dots */}
          <pattern id="wf-dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="#e2e8f0" />
          </pattern>
          <rect width={layout.width} height={layout.height} fill="url(#wf-dots)" />

          {/* Edges */}
          {workflow.edges.map((edge, i) => {
            const fn = nodeMap.get(edge.from);
            const tn = nodeMap.get(edge.to);
            const fp = layout.pos.get(edge.from);
            const tp = layout.pos.get(edge.to);
            if (!fn || !tn || !fp || !tp) return null;

            const fPts = pts(fp.x, fp.y, fn.type);
            const tPts = pts(tp.x, tp.y, tn.type);

            // Same or higher target → wrap to the right
            let src: Pos, dst: Pos;
            if (tp.y <= fp.y) {
              src = fPts.right;
              dst = tPts.right;
            } else {
              src = fPts.bot;
              dst = tPts.top;
            }

            const dy = Math.abs(dst.y - src.y);
            const dx = Math.abs(dst.x - src.x);
            const curve = Math.max(40, Math.min(dy * 0.45, 80));
            const hCurve = dx > 20 ? curve : 0;

            const cp1x = src.x;
            const cp1y = src.y + (tp.y > fp.y ? curve : -curve);
            const cp2x = dst.x;
            const cp2y = dst.y - (tp.y > fp.y ? curve : -curve);

            const mid: Pos = {
              x: 0.125 * src.x + 0.375 * cp1x + 0.375 * cp2x + 0.125 * dst.x,
              y: 0.125 * src.y + 0.375 * cp1y + 0.375 * cp2y + 0.125 * dst.y,
            };
            void hCurve;

            return (
              <g key={i}>
                <path
                  d={`M${src.x},${src.y} C${cp1x},${cp1y} ${cp2x},${cp2y} ${dst.x},${dst.y}`}
                  fill="none" stroke="#94a3b8" strokeWidth="1.5"
                  markerEnd="url(#wf-arrow)"
                />
                {edge.label && (
                  <>
                    <rect x={mid.x - 15} y={mid.y - 9} width="30" height="18"
                      rx="5" fill="white" stroke="#e2e8f0" strokeWidth="1" />
                    <text x={mid.x} y={mid.y + 4} textAnchor="middle"
                      fill="#64748b" fontSize="9" fontWeight="700">{edge.label}</text>
                  </>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {workflow.nodes.map(n => {
            const p = layout.pos.get(n.id);
            return p ? <NodeEl key={n.id} node={n} pos={p} /> : null;
          })}
        </svg>
      </div>

      <p className="text-xs text-gray-400">Hover over nodes to see descriptions. Scroll to explore larger diagrams.</p>
    </div>
  );
}
