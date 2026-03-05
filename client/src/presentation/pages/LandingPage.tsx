import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: 'Project Summary',
    description: 'Extracts objectives, scope, stakeholders, assumptions, and risks from raw requirements.',
    color: 'text-blue-600 bg-blue-50',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Process Workflow',
    description: 'Generates an interactive flowchart showing the end-to-end business process.',
    color: 'text-purple-600 bg-purple-50',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
    title: 'Screen Wireframes',
    description: 'Creates structured UI mockups for each screen identified in the requirements.',
    color: 'text-emerald-600 bg-emerald-50',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Project Timeline',
    description: 'Builds a Gantt chart with milestones, deliverables, and estimated hours.',
    color: 'text-orange-600 bg-orange-50',
  },
];

const steps = [
  {
    number: '01',
    title: 'Paste Requirements',
    description: 'Drop in your project brief, feature requests, or any raw requirements text.',
  },
  {
    number: '02',
    title: 'AI Analyzes in Real-Time',
    description: 'Watch as Claude processes your requirements and builds the full analysis.',
  },
  {
    number: '03',
    title: 'Review the Blueprint',
    description: 'Explore the summary, workflow, wireframes, and Gantt chart — all ready to share.',
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto animate-fade-in">

          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 leading-tight mb-6">
            Turn Project Requirements
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-purple-600">
              Into a Full Blueprint
            </span>
            <br />
            Instantly
          </h1>

          <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            Paste any project requirements and get a complete presales package — summary,
            workflow diagram, wireframes, and project timeline — in seconds.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/analyze" className="btn-primary text-base px-8 py-3.5 shadow-lg shadow-primary-200">
              Analyze Requirements
              <svg className="w-5 h-5 ml-2 inline-block" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <a href="#how-it-works" className="btn-outline text-base px-8 py-3.5">
              See How It Works
            </a>
          </div>
        </div>

        {/* Hero visual */}
        <div className="mt-20 max-w-5xl mx-auto animate-slide-up">
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-700">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-700">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-2 text-gray-400 text-sm">presales-ai.app/analyze</span>
            </div>
            <div className="p-8 text-left">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                  <p className="text-gray-400 text-xs font-medium mb-2 uppercase tracking-wider">Requirements</p>
                  <div className="space-y-1.5">
                    {['Build a customer portal with login...', 'Users can view invoices and pay...', 'Admin dashboard for reporting...'].map((line, i) => (
                      <div key={i} className="h-2 rounded-full bg-gray-600" style={{ width: `${85 - i * 15}%` }} />
                    ))}
                  </div>
                </div>
                <div className="bg-primary-900/50 rounded-xl p-4 border border-primary-700/50">
                  <p className="text-primary-300 text-xs font-medium mb-2 uppercase tracking-wider">AI Analysis</p>
                  <div className="space-y-1.5">
                    {[90, 75, 60, 80, 50].map((w, i) => (
                      <div key={i} className="h-2 rounded-full bg-primary-600/60" style={{ width: `${w}%` }} />
                    ))}
                  </div>
                </div>
                <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                  <p className="text-gray-400 text-xs font-medium mb-3 uppercase tracking-wider">Workflow</p>
                  <div className="flex items-center gap-2">
                    {['Start', 'Login', 'Dashboard', 'End'].map((node, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="px-2 py-1 rounded bg-purple-700/60 text-purple-200 text-xs">{node}</div>
                        {i < 3 && <div className="text-gray-500 text-xs">→</div>}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                  <p className="text-gray-400 text-xs font-medium mb-3 uppercase tracking-wider">Timeline</p>
                  <div className="space-y-2">
                    {[{ label: 'Phase 1', w: '60%', color: 'bg-blue-500' }, { label: 'Phase 2', w: '40%', color: 'bg-emerald-500' }].map((bar) => (
                      <div key={bar.label} className="flex items-center gap-2">
                        <span className="text-gray-400 text-xs w-12">{bar.label}</span>
                        <div className={`h-3 rounded-full ${bar.color} opacity-70`} style={{ width: bar.w }} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Everything a BA Needs to Kickstart a Project</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              One analysis run generates four essential deliverables that used to take days.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div key={f.title} className="card hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${f.color}`}>
                  {f.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-gray-500 text-lg">Three simple steps from requirements to blueprint.</p>
          </div>

          <div className="space-y-12">
            {steps.map((step, i) => (
              <div key={step.number} className={`flex gap-8 items-start ${i % 2 === 1 ? 'flex-row-reverse' : ''}`}>
                <div className="flex-shrink-0 w-24 h-24 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center shadow-lg shadow-primary-200">
                  <span className="text-3xl font-bold text-white">{step.number}</span>
                </div>
                <div className="flex-1 pt-3">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-500 text-lg leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link to="/analyze" className="btn-primary text-base px-8 py-4 shadow-lg shadow-primary-200">
              Try It Now — It's Free
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-4 border-t border-gray-200 text-center text-gray-400 text-sm">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-5 h-5 rounded bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center">
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <span className="font-medium text-gray-600">Presales AI</span>
        </div>
        <p>Instant presales blueprints from your requirements</p>
      </footer>
    </div>
  );
}
