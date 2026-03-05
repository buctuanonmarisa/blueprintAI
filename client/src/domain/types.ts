// Mirrors server/src/domain/types.ts — the shared data contract

export type NodeType = 'start' | 'end' | 'process' | 'decision' | 'data';
export type ComponentType =
  | 'header' | 'nav' | 'hero' | 'card' | 'table'
  | 'form' | 'chart' | 'button' | 'list' | 'sidebar'
  | 'modal' | 'footer';

export interface Stakeholder { name: string; role: string; }
export interface Risk {
  title: string;
  likelihood: 'low' | 'medium' | 'high';
  impact: 'low' | 'medium' | 'high';
  mitigation: string;
}
export interface ProjectSummary {
  title: string;
  objective: string;
  scope: string[];
  outOfScope: string[];
  stakeholders: Stakeholder[];
  assumptions: string[];
  risks: Risk[];
}

export interface WorkflowNode { id: string; label: string; type: NodeType; description?: string; }
export interface WorkflowEdge { from: string; to: string; label?: string; }
export interface WorkflowGraph { nodes: WorkflowNode[]; edges: WorkflowEdge[]; }

export interface WireframeComponent { type: ComponentType; label: string; children?: WireframeComponent[]; }
export interface WireframeScreen { name: string; description: string; components: WireframeComponent[]; }

export interface Deliverable { name: string; hours: number; }
export interface Milestone { name: string; color: string; deliverables: Deliverable[]; }
export interface ProjectTimeline { hoursPerDay: number; daysPerWeek: number; milestones: Milestone[]; }

export interface AnalysisResult {
  summary: ProjectSummary;
  workflow: WorkflowGraph;
  wireframes: WireframeScreen[];
  timeline: ProjectTimeline;
}

// SSE state machine
export type AnalysisPhase = 'idle' | 'streaming' | 'done' | 'error';

export interface AnalysisState {
  phase: AnalysisPhase;
  statusMessage: string;
  thinkingText: string;
  result: AnalysisResult | null;
  errorMessage: string;
  isDemo?: boolean;
}
