import Navbar from '../components/layout/Navbar';
import RequirementsForm from '../components/analysis/RequirementsForm';
import AnalysisProgress from '../components/analysis/AnalysisProgress';
import ResultsTabs from '../components/analysis/ResultsTabs';
import { useAnalysis } from '../../application/useAnalysis';

export default function AnalyzePage() {
  const { state, analyze, reset } = useAnalysis();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="sticky top-28">
              <h2 className="text-2xl font-bold mb-3">Analyze Requirements</h2>
              <p className="text-sm text-gray-500 mb-4">Paste your requirements and let Claude build the presales blueprint.</p>

              <RequirementsForm onSubmit={analyze} isLoading={state.phase === 'streaming'} />
            </div>
          </div>

          <div className="lg:col-span-2">
            {state.phase === 'idle' && (
              <div className="p-6 rounded-xl border border-dashed border-gray-200 text-center text-gray-500">
                Submit requirements to start the analysis. Live progress will appear here.
              </div>
            )}

            {state.phase === 'streaming' && (
              <AnalysisProgress statusMessage={state.statusMessage} thinkingText={state.thinkingText} />
            )}

            {state.phase === 'done' && state.result && (
              <ResultsTabs result={state.result} onReset={reset} isDemo={state.isDemo} />
            )}

          </div>
        </div>
      </main>
    </div>
  );
}
