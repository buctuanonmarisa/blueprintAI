import { useState, useRef, useCallback } from 'react';
import type { AnalysisResult, AnalysisState } from '../domain/types';
import { analyzeRequirements } from '../infrastructure/analyzeService';

const INITIAL_STATE: AnalysisState = {
  phase: 'idle',
  statusMessage: '',
  thinkingText: '',
  result: null,
  errorMessage: '',
  isDemo: false,
};

// Static fallback shown when the API is unavailable or out of credits
const STATIC_FALLBACK: AnalysisResult = {
  summary: {
    title: 'AI-Powered Tenant Screening System',
    objective: 'Build an intelligent tenant screening platform that automates the evaluation of rental applicants through AI-driven credit, income, employment, and rental history verification. The system will enable property managers to make consistent, compliant screening decisions while reducing manual review time by up to 80%.',
    scope: [
      'Online applicant portal with document upload',
      'AI-powered OCR document analysis and data extraction',
      'Credit bureau API integration (credit score ≥ 650 threshold)',
      'Income verification engine (≥ 2.5× monthly rent rule)',
      'Employment and rental history verification',
      'Missing document detection and applicant notification',
      'Automated scoring engine with pass/borderline/fail decisions',
      'Leasing agent dashboard with manual override capability',
      'Detailed screening report generation per applicant',
      'Email and SMS status notifications for applicants',
      'Fair Housing Act and FCRA compliance controls',
    ],
    outOfScope: [
      'Lease generation and e-signing',
      'Rent collection and payment processing',
      'Tenant maintenance request portal',
      'Property listing and marketing tools',
    ],
    stakeholders: [
      { name: 'Property Manager', role: 'Configures screening criteria per property and reviews reports' },
      { name: 'Leasing Agent', role: 'Reviews borderline cases, overrides decisions, and communicates with applicants' },
      { name: 'Rental Applicant', role: 'Submits application, uploads documents, and tracks screening status' },
      { name: 'AI / ML Engineer', role: 'Builds and maintains OCR and scoring models' },
      { name: 'Compliance Officer', role: 'Ensures Fair Housing Act and FCRA regulatory adherence' },
      { name: 'IT / DevOps', role: 'Manages AWS deployment, integrations, and data security' },
    ],
    assumptions: [
      'Third-party credit bureau API (Experian or TransUnion) is available and licensed',
      'Applicants can upload income documents in PDF or image format',
      'System will be deployed on AWS with S3 for document storage',
      'Existing property management system (Yardi) exposes an integration API',
      'Screening records must be retained for 7 years per FCRA requirements',
    ],
    risks: [
      { title: 'Fair Housing Violations', likelihood: 'medium', impact: 'high', mitigation: 'Engage compliance counsel to audit screening criteria; apply identical rules across all applicants; maintain audit logs' },
      { title: 'PII Data Breach', likelihood: 'low', impact: 'high', mitigation: 'Encrypt data at rest and in transit; enforce role-based access; conduct quarterly security audits' },
      { title: 'False Positive Denials', likelihood: 'medium', impact: 'medium', mitigation: 'Tune AI scoring thresholds with historical data; require human review for borderline scores' },
      { title: 'Third-Party API Downtime', likelihood: 'low', impact: 'medium', mitigation: 'Implement retry logic, circuit breakers, and fallback to manual review workflow' },
    ],
  },
  workflow: {
    nodes: [
      { id: 'n1', label: 'Start', type: 'start' },
      { id: 'n2', label: 'Submit Application', type: 'process', description: 'Applicant fills out form and uploads ID, pay stubs, and bank statements' },
      { id: 'n3', label: 'Documents Complete?', type: 'decision', description: 'AI checks for all required documents and flags missing items' },
      { id: 'n4', label: 'Request Missing Docs', type: 'process', description: 'System sends email/SMS notification listing missing documents' },
      { id: 'n5', label: 'AI Screening', type: 'process', description: 'OCR extracts data; credit, income, employment, and rental history are checked' },
      { id: 'n6', label: 'All Criteria Met?', type: 'decision', description: 'Evaluates credit ≥ 650, income ≥ 2.5× rent, employment verified, no recent evictions' },
      { id: 'n7', label: 'Agent Review', type: 'process', description: 'Leasing agent manually reviews borderline application and may override' },
      { id: 'n8', label: 'Generate Report', type: 'data', description: 'Comprehensive screening report with scores, flags, and rationale is created' },
      { id: 'n9', label: 'Notify Applicant', type: 'process', description: 'Applicant receives approval or denial notification with next steps' },
      { id: 'n10', label: 'End', type: 'end' },
    ],
    edges: [
      { from: 'n1', to: 'n2' },
      { from: 'n2', to: 'n3' },
      { from: 'n3', to: 'n4', label: 'Incomplete' },
      { from: 'n3', to: 'n5', label: 'Complete' },
      { from: 'n4', to: 'n2', label: 'Re-submit' },
      { from: 'n5', to: 'n6' },
      { from: 'n6', to: 'n7', label: 'No / Borderline' },
      { from: 'n6', to: 'n8', label: 'Yes / Passed' },
      { from: 'n7', to: 'n8' },
      { from: 'n8', to: 'n9' },
      { from: 'n9', to: 'n10' },
    ],
  },
  wireframes: [
    {
      name: 'Applicant Portal',
      description: 'Application submission form where tenants fill out personal info and upload supporting documents',
      components: [
        { type: 'header', label: 'Application Portal Header' },
        { type: 'hero', label: 'Apply for Your Next Home' },
        { type: 'form', label: 'Personal Information Form' },
        { type: 'form', label: 'Document Upload Form' },
        { type: 'button', label: 'Submit Application' },
      ],
    },
    {
      name: 'Application Status',
      description: 'Real-time status tracking page for applicants to monitor their screening progress',
      components: [
        { type: 'header', label: 'Application Tracker Header' },
        { type: 'card', label: 'KPI Summary Cards — Screening Progress' },
        { type: 'list', label: 'Document Submission Checklist' },
        { type: 'table', label: 'Criteria Check Status Table' },
        { type: 'button', label: 'Upload Missing Documents' },
      ],
    },
    {
      name: 'Leasing Dashboard',
      description: 'Leasing agent overview showing all applications, approval rates, and pending reviews',
      components: [
        { type: 'sidebar', label: 'Leasing Agent Sidebar Navigation' },
        { type: 'card', label: 'KPI Summary Cards — Applications and Approvals' },
        { type: 'chart', label: 'Application Volume and Approval Rate Charts' },
        { type: 'table', label: 'Applications Queue Table' },
        { type: 'button', label: 'Export Reports' },
      ],
    },
    {
      name: 'Application Detail',
      description: 'Full applicant profile with all screening criteria results and agent override controls',
      components: [
        { type: 'header', label: 'Application Detail Header' },
        { type: 'card', label: 'Applicant Profile Summary Cards' },
        { type: 'table', label: 'Screening Criteria Results Table' },
        { type: 'list', label: 'Document Verification List' },
        { type: 'button', label: 'Approve or Decline Application' },
      ],
    },
    {
      name: 'Screening Report',
      description: 'AI-generated screening report with scores, risk flags, and full verification details',
      components: [
        { type: 'header', label: 'Screening Report Header' },
        { type: 'card', label: 'KPI Summary Cards — Credit Score and Income Ratio' },
        { type: 'chart', label: 'Screening Criteria Score Charts' },
        { type: 'table', label: 'Verification Results Table' },
        { type: 'button', label: 'Download PDF Report' },
      ],
    },
  ],
  timeline: {
    hoursPerDay: 8,
    daysPerWeek: 5,
    milestones: [
      {
        name: 'Phase 1: Discovery & Architecture',
        color: '#3b82f6',
        deliverables: [
          { name: 'Requirements gathering and compliance review', hours: 24 },
          { name: 'System architecture and database design', hours: 32 },
          { name: 'UI/UX wireframes and design system', hours: 24 },
        ],
      },
      {
        name: 'Phase 2: AI & Backend Development',
        color: '#10b981',
        deliverables: [
          { name: 'AI document analysis and OCR integration', hours: 40 },
          { name: 'Credit bureau and income verification APIs', hours: 32 },
          { name: 'Employment and rental history verification', hours: 32 },
          { name: 'Screening rules engine and scoring algorithm', hours: 56 },
        ],
      },
      {
        name: 'Phase 3: Frontend Development',
        color: '#8b5cf6',
        deliverables: [
          { name: 'Applicant portal and document upload', hours: 40 },
          { name: 'Application status tracking page', hours: 24 },
          { name: 'Leasing agent dashboard and review tools', hours: 40 },
          { name: 'Screening report generation and export', hours: 16 },
        ],
      },
      {
        name: 'Phase 4: Testing & Deployment',
        color: '#f59e0b',
        deliverables: [
          { name: 'Fair housing compliance and security testing', hours: 24 },
          { name: 'Performance testing and load simulation', hours: 24 },
          { name: 'User acceptance testing and bug fixes', hours: 24 },
          { name: 'AWS deployment and go-live', hours: 8 },
        ],
      },
    ],
  },
};

export function useAnalysis() {
  const [state, setState] = useState<AnalysisState>(INITIAL_STATE);
  const abortRef = useRef<AbortController | null>(null);

  const analyze = useCallback(async (requirements: string) => {
    abortRef.current?.abort();
    abortRef.current = new AbortController();

    setState({ phase: 'streaming', statusMessage: 'Starting analysis...', thinkingText: '', result: null, errorMessage: '', isDemo: false });

    try {
      await analyzeRequirements({
        requirements,
        signal: abortRef.current.signal,
        onStatus: (message) =>
          setState((s) => ({ ...s, statusMessage: message })),
        onChunk: (text) =>
          setState((s) => ({ ...s, thinkingText: s.thinkingText + text })),
        onResult: (data) =>
          setState({ phase: 'done', statusMessage: 'Analysis complete!', thinkingText: '', result: data as AnalysisResult, errorMessage: '', isDemo: false }),
        onError: (_message) =>
          // API error → fall back to static demo data
          setState({ phase: 'done', statusMessage: 'Demo data loaded.', thinkingText: '', result: STATIC_FALLBACK, errorMessage: '', isDemo: true }),
      });

      // Stream ended without a result event → use fallback
      setState((s) => {
        if (s.phase === 'streaming') {
          return { ...s, phase: 'done', statusMessage: 'Demo data loaded.', result: STATIC_FALLBACK, isDemo: true };
        }
        return s;
      });
    } catch (err) {
      if ((err as Error).name === 'AbortError') return;
      // Any unexpected error → fall back silently
      setState({ phase: 'done', statusMessage: 'Demo data loaded.', thinkingText: '', result: STATIC_FALLBACK, errorMessage: '', isDemo: true });
    }
  }, []);

  const reset = useCallback(() => {
    abortRef.current?.abort();
    setState(INITIAL_STATE);
  }, []);

  return { state, analyze, reset };
}
