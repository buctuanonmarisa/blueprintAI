interface Props {
  statusMessage: string;
  thinkingText: string;
}

export default function AnalysisProgress({ statusMessage, thinkingText }: Props) {
  return (
    <div className="space-y-4 animate-fade-in">
      {/* Status bar */}
      <div className="flex items-center gap-3 py-3 px-4 bg-primary-50 rounded-xl border border-primary-200">
        <div className="flex-shrink-0">
          <svg className="w-5 h-5 text-primary-600 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        </div>
        <span className="text-sm font-medium text-primary-800">{statusMessage || 'Starting analysis…'}</span>
      </div>

      {/* Live streaming text */}
      {thinkingText && (
        <div className="rounded-xl border border-gray-200 bg-gray-50 overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-2.5 border-b border-gray-200 bg-white">
            <div className="flex gap-1">
              <div className="w-2 h-2 rounded-full bg-gray-300 animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-2 h-2 rounded-full bg-gray-300 animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-2 h-2 rounded-full bg-gray-300 animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Claude is thinking…</span>
          </div>
          <div className="p-4 max-h-80 overflow-y-auto">
            <pre className="text-xs text-gray-600 font-mono whitespace-pre-wrap leading-relaxed">
              {thinkingText}
              <span className="cursor-blink">▌</span>
            </pre>
          </div>
        </div>
      )}

      {/* Progress steps */}
      <div className="grid grid-cols-4 gap-2">
        {['Project Summary', 'Workflow', 'Wireframes', 'Timeline'].map((step) => (
          <div key={step}
            className="text-center py-2.5 px-2 rounded-lg bg-gray-100 text-xs text-gray-400 font-medium"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-gray-300 mx-auto mb-1.5 animate-pulse" />
            {step}
          </div>
        ))}
      </div>
    </div>
  );
}
