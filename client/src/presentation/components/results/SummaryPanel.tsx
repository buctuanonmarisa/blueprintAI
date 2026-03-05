import type { ProjectSummary } from '../../../domain/types';

const RISK_BG: Record<string, string> = {
  low: 'bg-green-100 text-green-700',
  medium: 'bg-amber-100 text-amber-700',
  high: 'bg-red-100 text-red-700',
};

export default function SummaryPanel({ summary }: { summary: ProjectSummary }) {
  return (
    <div className="space-y-5">
      {/* Header card */}
      <div className="p-5 rounded-xl bg-gradient-to-br from-indigo-50 to-violet-50 border border-indigo-100">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-indigo-100 flex items-center justify-center flex-shrink-0">
            <svg className="w-6 h-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">{summary.title}</h2>
            <p className="text-sm text-gray-600 mt-1 leading-relaxed">{summary.objective}</p>
          </div>
        </div>
      </div>

      {/* Scope / Out of Scope */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-5 bg-white border rounded-xl shadow-sm">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <span className="inline-flex w-4 h-4 rounded-full bg-emerald-100 items-center justify-center">
              <svg className="w-2.5 h-2.5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </span>
            Deliverables &amp; Scope
          </h3>
          <ul className="space-y-2">
            {summary.scope.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="mt-0.5 text-emerald-500 flex-shrink-0 font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-5 bg-white border rounded-xl shadow-sm">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <span className="inline-flex w-4 h-4 rounded-full bg-gray-100 items-center justify-center">
              <svg className="w-2.5 h-2.5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </span>
            Out of Scope
          </h3>
          <ul className="space-y-2">
            {summary.outOfScope.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                <span className="mt-0.5 flex-shrink-0">✕</span>
                <span className="line-through">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Stakeholders */}
      <div className="p-5 bg-white border rounded-xl shadow-sm">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
          Stakeholders
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {summary.stakeholders.map((s) => (
            <div key={s.name} className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100">
              <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-bold text-indigo-600">{s.name[0]}</span>
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-800 truncate">{s.name}</p>
                <p className="text-xs text-gray-500 truncate">{s.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Assumptions */}
      {summary.assumptions.length > 0 && (
        <div className="p-5 bg-white border rounded-xl shadow-sm">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Assumptions
          </h3>
          <ul className="space-y-2">
            {summary.assumptions.map((a, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700">
                <span className="flex-shrink-0 text-indigo-400 mt-0.5 text-base leading-4">◈</span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Risks */}
      {summary.risks.length > 0 && (
        <div className="p-5 bg-white border rounded-xl shadow-sm">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Risks
          </h3>
          <div className="space-y-3">
            {summary.risks.map((r) => (
              <div key={r.title} className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <p className="text-sm font-semibold text-gray-800">{r.title}</p>
                  <div className="flex gap-1.5 flex-shrink-0">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${RISK_BG[r.likelihood]}`}>
                      {r.likelihood}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${RISK_BG[r.impact]}`}>
                      {r.impact}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">{r.mitigation}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
