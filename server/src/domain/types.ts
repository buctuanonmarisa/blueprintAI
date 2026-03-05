// ── Core domain entities ───────────────────────────────────────────────────

export interface ProjectSummary {
  title: string;
  objective: string;
  scope: string[];
  outOfScope: string[];
  stakeholders: Stakeholder[];
  assumptions: string[];
  risks: Risk[];
}

export interface Stakeholder {
  name: string;
  role: string;
}

export interface Risk {
  title: string;
  likelihood: 'low' | 'medium' | 'high';
  impact: 'low' | 'medium' | 'high';
  mitigation: string;
}

// ── Workflow graph ──────────────────────────────────────────────────────────

export type NodeType = 'start' | 'end' | 'process' | 'decision' | 'data';

export interface WorkflowNode {
  id: string;
  label: string;
  type: NodeType;
  description?: string;
}

export interface WorkflowEdge {
  from: string;
  to: string;
  label?: string;
}

export interface WorkflowGraph {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
}

// ── Wireframes ──────────────────────────────────────────────────────────────

export type ComponentType =
  | 'header' | 'nav' | 'hero' | 'card' | 'table'
  | 'form' | 'chart' | 'button' | 'list' | 'sidebar'
  | 'modal' | 'footer';

export interface WireframeComponent {
  type: ComponentType;
  label: string;
  children?: WireframeComponent[];
}

export interface WireframeScreen {
  name: string;
  description: string;
  components: WireframeComponent[];
}

// ── Project timeline ────────────────────────────────────────────────────────

export interface Deliverable {
  name: string;
  hours: number;
}

export interface Milestone {
  name: string;
  color: string;
  deliverables: Deliverable[];
}

export interface ProjectTimeline {
  hoursPerDay: number;
  daysPerWeek: number;
  milestones: Milestone[];
}

// ── Full analysis result ────────────────────────────────────────────────────

export interface AnalysisResult {
  summary: ProjectSummary;
  workflow: WorkflowGraph;
  wireframes: WireframeScreen[];
  timeline: ProjectTimeline;
}

// ── SSE event types ─────────────────────────────────────────────────────────

export type SSEPayload =
  | { type: 'status';  payload: { message: string } }
  | { type: 'chunk';   payload: { text: string } }
  | { type: 'result';  payload: { data: AnalysisResult } }
  | { type: 'error';   payload: { message: string } };
