import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  const isAnalyzePage = location.pathname === '/analyze';

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center shadow-sm">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <span className="text-lg font-semibold text-gray-900 group-hover:text-primary-700 transition-colors">
              Presales AI
            </span>
          </Link>

          <div className="flex items-center gap-4">
            {!isAnalyzePage && (
              <Link to="/analyze" className="btn-primary text-sm px-4 py-2">
                Start Analysis
              </Link>
            )}
            {isAnalyzePage && (
              <Link to="/" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                ← Back to Home
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
