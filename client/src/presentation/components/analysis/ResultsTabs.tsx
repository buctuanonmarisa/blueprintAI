import { useState } from 'react';
import type { AnalysisResult } from '../../../domain/types';
import SummaryPanel from '../results/SummaryPanel';
import WorkflowDiagram from '../results/WorkflowDiagram';
import WireframePanel from '../results/WireframePanel';
import GanttPanel from '../results/GanttPanel';
import PrintReport from '../results/PrintReport';

interface Props {
  result: AnalysisResult;
  onReset: () => void;
  isDemo?: boolean;
}

const tabs = [
  {
    id: 'summary',
    label: 'Summary',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    id: 'workflow',
    label: 'Workflow',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    id: 'wireframes',
    label: 'Wireframes',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
  },
  {
    id: 'timeline',
    label: 'Timeline',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
] as const;

type TabId = typeof tabs[number]['id'];

export default function ResultsTabs({ result, onReset, isDemo }: Props) {
  const [activeTab, setActiveTab] = useState<TabId>('summary');

  return (
    <div className="animate-fade-in">
      {/* Demo notice */}
      {isDemo && (
        <div className="flex items-center gap-2 mb-4 p-3 bg-amber-50 rounded-xl border border-amber-200">
          <svg className="w-4 h-4 text-amber-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-xs text-amber-700">
            <span className="font-semibold">Demo data</span> — API unavailable or out of credits. Showing a sample tenant screening blueprint.
          </p>
        </div>
      )}

      {/* Success banner */}
      <div className={`flex items-center justify-between mb-6 p-4 rounded-xl border ${isDemo ? 'bg-slate-50 border-slate-200' : 'bg-emerald-50 border-emerald-200'}`}>
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isDemo ? 'bg-slate-100' : 'bg-emerald-100'}`}>
            <svg className={`w-5 h-5 ${isDemo ? 'text-slate-500' : 'text-emerald-600'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <p className={`text-sm font-semibold ${isDemo ? 'text-slate-700' : 'text-emerald-800'}`}>
              {isDemo ? 'Sample Blueprint' : 'Analysis Complete'}
            </p>
            <p className={`text-xs ${isDemo ? 'text-slate-500' : 'text-emerald-600'}`}>{result.summary.title}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Download PDF */}
          <button
            onClick={() => window.print()}
            className={`text-sm font-medium flex items-center gap-1.5 transition-colors ${isDemo ? 'text-slate-600 hover:text-slate-900' : 'text-emerald-700 hover:text-emerald-900'}`}
            title="Download as PDF"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <span className="hidden sm:block">Download PDF</span>
          </button>

          {/* New Analysis */}
          <button
            onClick={onReset}
            className={`text-sm font-medium flex items-center gap-1 transition-colors ${isDemo ? 'text-slate-600 hover:text-slate-900' : 'text-emerald-700 hover:text-emerald-900'}`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span className="hidden sm:block">New Analysis</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-gray-100 rounded-xl mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
              activeTab === tab.id
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.icon}
            <span className="hidden sm:block">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="min-h-[400px]">
        {activeTab === 'summary' && <SummaryPanel summary={result.summary} />}
        {activeTab === 'workflow' && <WorkflowDiagram workflow={result.workflow} />}
        {activeTab === 'wireframes' && <WireframePanel wireframes={result.wireframes} />}
        {activeTab === 'timeline' && <GanttPanel timeline={result.timeline} />}
      </div>

      {/* Hidden print report — rendered into document.body via portal */}
      <PrintReport result={result} />
    </div>
  );
}
