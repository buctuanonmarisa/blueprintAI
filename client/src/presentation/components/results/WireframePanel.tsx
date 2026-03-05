import { useState } from 'react';
import type { WireframeScreen, WireframeComponent, ComponentType } from '../../../domain/types';

// ── Component renderers ───────────────────────────────────────────

function HeaderEl({ label }: { label: string }) {
  const hasSearch = /search/i.test(label);
  return (
    <div className="flex items-center justify-between bg-gray-900 px-4 py-3 gap-3">
      <div className="flex items-center gap-2 flex-shrink-0">
        <div className="w-7 h-7 rounded bg-indigo-500 flex items-center justify-center">
          <div className="w-3 h-3 bg-white rounded-sm opacity-80" />
        </div>
        <div className="flex flex-col gap-1">
          <div className="h-2 w-14 bg-gray-600 rounded" />
        </div>
      </div>
      {hasSearch && (
        <div className="flex items-center gap-1.5 bg-gray-700 rounded-lg px-3 py-1.5 flex-1 max-w-48">
          <div className="w-3 h-3 rounded-full border-2 border-gray-500" />
          <div className="h-2 flex-1 bg-gray-600 rounded" />
        </div>
      )}
      <div className="flex items-center gap-3 flex-shrink-0">
        {['w-10', 'w-12', 'w-10'].map((w, i) => (
          <div key={i} className={`h-2 ${w} bg-gray-600 rounded`} />
        ))}
        <div className="h-6 w-14 bg-indigo-600 rounded text-[8px] text-white flex items-center justify-center font-semibold">Login</div>
      </div>
    </div>
  );
}

function NavEl() {
  return (
    <div className="flex items-center gap-1 bg-gray-100 px-4 py-2 border-b border-gray-200 overflow-x-auto">
      {['Home', 'Products', 'About', 'Contact', 'More'].map((item, i) => (
        <div key={i} className={`px-3 py-1.5 rounded text-[9px] font-medium whitespace-nowrap flex-shrink-0 ${
          i === 0 ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-200'
        }`}>
          {item}
        </div>
      ))}
    </div>
  );
}

function HeroEl({ label }: { label: string }) {
  return (
    <div className="relative bg-gradient-to-br from-indigo-600 to-violet-700 px-8 py-10 flex flex-col items-center gap-3 text-center overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="absolute rounded-full bg-white"
            style={{ width: `${80 + i * 60}px`, height: `${80 + i * 60}px`, top: '-20%', left: `${i * 20}%`, opacity: 0.1 + i * 0.05 }} />
        ))}
      </div>
      <div className="relative z-10 space-y-2">
        <div className="h-4 w-48 bg-white/30 rounded mx-auto" />
        <div className="h-2.5 w-64 bg-white/20 rounded mx-auto" />
        <div className="h-2 w-40 bg-white/15 rounded mx-auto" />
      </div>
      <div className="relative z-10 flex gap-2 mt-2">
        <div className="h-7 w-20 bg-white rounded font-semibold text-[9px] text-indigo-700 flex items-center justify-center">
          {label.split(' ').slice(0, 2).join(' ')}
        </div>
        <div className="h-7 w-20 border border-white/50 rounded text-[9px] text-white/80 flex items-center justify-center">
          Learn More
        </div>
      </div>
    </div>
  );
}

function SearchBarEl() {
  return (
    <div className="px-4 py-3 bg-white border-b border-gray-100">
      <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2">
        <div className="w-3.5 h-3.5 rounded-full border-2 border-gray-400 flex-shrink-0" />
        <div className="flex-1 h-2.5 bg-gray-200 rounded" />
        <div className="h-5 w-12 bg-indigo-500 rounded text-[8px] text-white flex items-center justify-center flex-shrink-0">Search</div>
      </div>
    </div>
  );
}

function CardGridEl({ label }: { label: string }) {
  const isKpi = /kpi|summary|metric/i.test(label);
  return (
    <div className="p-4">
      <div className="h-2.5 w-28 bg-gray-300 rounded mb-3" />
      <div className={`grid gap-3 ${isKpi ? 'grid-cols-4' : 'grid-cols-3'}`}>
        {[...Array(isKpi ? 4 : 6)].map((_, i) => (
          <div key={i} className="border border-gray-200 rounded-lg overflow-hidden shadow-sm">
            {!isKpi && <div className="h-12 bg-gradient-to-br from-gray-100 to-gray-200" />}
            <div className={`p-2 ${isKpi ? 'text-center py-3' : ''}`}>
              {isKpi ? (
                <>
                  <div className="h-5 w-12 bg-indigo-200 rounded mx-auto mb-1" />
                  <div className="h-2 w-16 bg-gray-200 rounded mx-auto" />
                </>
              ) : (
                <>
                  <div className="h-2 bg-gray-200 rounded w-3/4 mb-1" />
                  <div className="h-2 bg-gray-100 rounded w-1/2 mb-1" />
                  <div className="h-2 bg-indigo-100 rounded w-1/3" />
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FormEl({ label }: { label: string }) {
  const isPayment = /payment|card|billing/i.test(label);
  const fields = isPayment
    ? ['Card Number', 'Expiry Date', 'CVV', 'Name on Card']
    : ['Full Name', 'Email Address', 'Phone Number', 'Message'];
  return (
    <div className="p-4 space-y-3">
      <div className="h-3 w-32 bg-gray-400 rounded font-medium" />
      {fields.slice(0, 3).map((_f, i) => (
        <div key={i} className="space-y-1">
          <div className="h-2 w-20 bg-gray-400 rounded" />
          <div className="w-full h-7 bg-white border-2 border-gray-200 rounded-lg" />
        </div>
      ))}
      {isPayment && (
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <div className="h-2 w-16 bg-gray-400 rounded" />
            <div className="w-full h-7 bg-white border-2 border-gray-200 rounded-lg" />
          </div>
          <div className="space-y-1">
            <div className="h-2 w-10 bg-gray-400 rounded" />
            <div className="w-full h-7 bg-white border-2 border-gray-200 rounded-lg" />
          </div>
        </div>
      )}
      <div className="flex justify-end pt-1">
        <div className="h-7 w-24 bg-indigo-600 rounded text-[9px] text-white flex items-center justify-center font-semibold">Submit</div>
      </div>
    </div>
  );
}

function TableEl({ label }: { label: string }) {
  const cols = label.toLowerCase().includes('order') ? ['Order ID', 'Customer', 'Date', 'Status', 'Total']
    : ['Name', 'Type', 'Status', 'Updated'];
  return (
    <div className="p-4">
      <div className="h-2.5 w-24 bg-gray-300 rounded mb-3" />
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <div className="flex bg-gray-50 border-b border-gray-200">
          {cols.map((_c, i) => (
            <div key={i} className="flex-1 px-3 py-2">
              <div className="h-2.5 bg-gray-400 rounded" style={{ width: `${50 + i * 8}%` }} />
            </div>
          ))}
        </div>
        {[...Array(4)].map((_, row) => (
          <div key={row} className={`flex border-b border-gray-100 last:border-0 ${row % 2 === 1 ? 'bg-gray-50/50' : ''}`}>
            {cols.map((_, col) => (
              <div key={col} className="flex-1 px-3 py-2">
                {col === cols.length - 2 ? (
                  <div className="h-4 w-14 rounded-full bg-green-100 border border-green-200" />
                ) : (
                  <div className="h-2 bg-gray-200 rounded" style={{ width: `${40 + (col + row) * 7}%` }} />
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function ChartEl({ label }: { label: string }) {
  const isLine = /revenue|trend|sales/i.test(label);
  const bars = [38, 55, 42, 68, 52, 75, 48, 62, 58, 70];
  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="h-2.5 w-28 bg-gray-300 rounded" />
        <div className="flex gap-2">
          {['W', 'M', 'Y'].map(p => (
            <div key={p} className={`w-6 h-5 rounded text-[8px] flex items-center justify-center font-semibold ${
              p === 'M' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-400'
            }`}>{p}</div>
          ))}
        </div>
      </div>
      <div className="border border-gray-100 rounded-lg bg-gray-50 p-3 h-28 relative overflow-hidden">
        {isLine ? (
          <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
            <polyline
              points={bars.map((v, i) => `${i * 11},${40 - v * 0.4}`).join(' ')}
              fill="none" stroke="#6366f1" strokeWidth="2"
            />
            <polyline
              points={`0,${40 - bars[0] * 0.4} ${bars.map((v, i) => `${i * 11},${40 - v * 0.4}`).join(' ')} 99,40 0,40`}
              fill="url(#chartGrad)" opacity="0.2"
            />
            <defs>
              <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        ) : (
          <div className="flex items-end gap-1 h-full px-1">
            {bars.map((h, i) => (
              <div key={i} className="flex-1 rounded-t"
                style={{ height: `${h}%`, background: `hsl(${240 + i * 8}, 70%, ${55 + i * 2}%)` }} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ButtonEl({ label }: { label: string }) {
  return (
    <div className="px-4 py-3 flex flex-wrap gap-2">
      <div className="px-4 py-2 bg-indigo-600 rounded-lg text-[9px] text-white font-semibold shadow-sm">{label}</div>
      <div className="px-4 py-2 border-2 border-gray-300 rounded-lg text-[9px] text-gray-500 font-medium">Cancel</div>
      <div className="px-4 py-2 border border-red-200 rounded-lg text-[9px] text-red-500 font-medium">Delete</div>
    </div>
  );
}

function ListEl({ label: _label }: { label: string }) {
  return (
    <div className="p-4">
      <div className="h-2.5 w-24 bg-gray-300 rounded mb-3" />
      <div className="space-y-2">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-100">
            <div className="w-2 h-2 rounded-full bg-indigo-400 flex-shrink-0" />
            <div className="h-2.5 bg-gray-200 rounded flex-1" style={{ width: `${50 + i * 10}%` }} />
            <div className="w-4 h-4 rounded bg-gray-100 flex-shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}

function SidebarEl() {
  return (
    <div className="w-36 bg-gray-900 flex-shrink-0 py-4 flex flex-col gap-1 min-h-full">
      <div className="px-4 mb-3">
        <div className="h-2.5 w-20 bg-gray-700 rounded" />
      </div>
      {['Dashboard', 'Products', 'Orders', 'Customers', 'Analytics', 'Settings'].map((_item, i) => (
        <div key={i} className={`flex items-center gap-2 px-4 py-2 mx-2 rounded-lg ${
          i === 0 ? 'bg-indigo-600' : 'hover:bg-gray-800'
        }`}>
          <div className="w-3 h-3 bg-gray-500 rounded flex-shrink-0" />
          <div className="h-2 bg-gray-600 rounded" style={{ width: `${30 + i * 8}px` }} />
        </div>
      ))}
    </div>
  );
}

function ModalEl({ label: _label }: { label: string }) {
  return (
    <div className="relative p-4 flex items-center justify-center min-h-28">
      <div className="absolute inset-0 bg-black/20 rounded" />
      <div className="relative bg-white border border-gray-200 rounded-xl shadow-2xl p-5 w-full max-w-52 space-y-3 z-10">
        <div className="flex items-center justify-between">
          <div className="h-3 w-24 bg-gray-400 rounded" />
          <div className="w-5 h-5 bg-gray-100 rounded-full flex items-center justify-center text-[10px] text-gray-400">✕</div>
        </div>
        <div className="space-y-1.5">
          <div className="h-2 bg-gray-200 rounded w-full" />
          <div className="h-2 bg-gray-200 rounded w-4/5" />
          <div className="h-2 bg-gray-100 rounded w-3/5" />
        </div>
        <div className="flex gap-2 justify-end pt-1">
          <div className="h-6 w-14 border border-gray-300 rounded text-[8px] text-gray-400 flex items-center justify-center">Cancel</div>
          <div className="h-6 w-14 bg-indigo-600 rounded text-[8px] text-white flex items-center justify-center">Confirm</div>
        </div>
      </div>
    </div>
  );
}

function FooterEl() {
  return (
    <div className="bg-gray-900 px-5 py-5">
      <div className="grid grid-cols-3 gap-4 mb-4">
        {['Company', 'Products', 'Connect'].map((_col, ci) => (
          <div key={ci} className="space-y-2">
            <div className="h-2.5 w-14 bg-gray-500 rounded" />
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-2 bg-gray-700 rounded" style={{ width: `${50 + i * 15}%` }} />
            ))}
          </div>
        ))}
      </div>
      <div className="pt-3 border-t border-gray-700 flex items-center justify-between">
        <div className="h-2 w-36 bg-gray-700 rounded" />
        <div className="flex gap-2">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="w-6 h-6 rounded-full bg-gray-700" />
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Component router ──────────────────────────────────────────────
function renderComp(comp: WireframeComponent, idx: number) {
  const lbl = comp.label;
  switch (comp.type as ComponentType) {
    case 'header':  return <HeaderEl key={idx} label={lbl} />;
    case 'nav':     return <NavEl key={idx} />;
    case 'hero':    return <HeroEl key={idx} label={lbl} />;
    case 'card':    return <CardGridEl key={idx} label={lbl} />;
    case 'form':    return <FormEl key={idx} label={lbl} />;
    case 'table':   return <TableEl key={idx} label={lbl} />;
    case 'chart':   return <ChartEl key={idx} label={lbl} />;
    case 'button':  return <ButtonEl key={idx} label={lbl} />;
    case 'list':    return <ListEl key={idx} label={lbl} />;
    case 'sidebar': return null; // handled at screen level
    case 'modal':   return <ModalEl key={idx} label={lbl} />;
    case 'footer':  return <FooterEl key={idx} />;
    default:
      return (
        <div key={idx} className="mx-4 my-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded text-xs text-gray-500">
          {lbl}
        </div>
      );
  }
}

// ── Screen browser frame ──────────────────────────────────────────
function ScreenFrame({ screen }: { screen: WireframeScreen }) {
  const hasSidebar = screen.components.some(c => c.type === 'sidebar');
  const hasSearch  = screen.components.some(c => /search/i.test(c.label));
  const sidebar = screen.components.find(c => c.type === 'sidebar');
  const rest    = screen.components.filter(c => c.type !== 'sidebar');

  return (
    <div className="rounded-xl overflow-hidden border-2 border-gray-300 shadow-xl bg-white">
      {/* Browser chrome */}
      <div className="bg-gray-200 px-3 py-2 flex items-center gap-2 border-b border-gray-300">
        <div className="flex gap-1.5 flex-shrink-0">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 bg-white rounded h-5 mx-2 flex items-center px-2 gap-1 border border-gray-300">
          <div className="w-2.5 h-2.5 rounded-full border border-gray-300 flex-shrink-0" />
          <div className="text-[8px] text-gray-400 truncate">app.example.com/{screen.name.toLowerCase().replace(/\s+/g, '-')}</div>
        </div>
        <div className="w-4 h-4 rounded bg-gray-300 flex-shrink-0" />
      </div>

      {/* Page content */}
      <div className="bg-white">
        {hasSidebar ? (
          <div className="flex">
            {sidebar && <SidebarEl />}
            <div className="flex-1 overflow-hidden">
              {hasSearch && <SearchBarEl />}
              {rest.map((c, i) => renderComp(c, i))}
            </div>
          </div>
        ) : (
          <>
            {hasSearch && <SearchBarEl />}
            {rest.map((c, i) => renderComp(c, i))}
          </>
        )}
      </div>
    </div>
  );
}

// ── Main export ───────────────────────────────────────────────────
export default function WireframePanel({ wireframes, printAll }: { wireframes: WireframeScreen[], printAll?: boolean }) {
  const [active, setActive] = useState(0);

  // Print-all mode: render every screen stacked (used in PDF report)
  if (printAll) {
    return (
      <div className="space-y-8">
        {wireframes.map((screen, i) => (
          <div key={i} className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-gray-800">{screen.name}</span>
              <span className="text-xs text-gray-400">— {screen.description}</span>
            </div>
            <ScreenFrame screen={screen} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="p-6 bg-white border rounded-xl shadow-sm space-y-4">
      {/* Header */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-violet-100 flex items-center justify-center">
          <svg className="w-5 h-5 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-900">Wireframes</h3>
        <span className="ml-auto text-xs text-gray-400">{wireframes.length} screen{wireframes.length !== 1 ? 's' : ''}</span>
      </div>

      {/* Screen tabs */}
      <div className="flex gap-1 flex-wrap">
        {wireframes.map((w, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              active === i
                ? 'bg-violet-600 text-white shadow-sm'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {w.name}
          </button>
        ))}
      </div>

      {/* Active screen info */}
      {wireframes[active] && (
        <>
          <div className="flex items-start gap-3">
            <div className="flex-1">
              <p className="text-xs text-gray-500">{wireframes[active].description}</p>
            </div>
            <div className="flex flex-wrap gap-1.5 justify-end">
              {wireframes[active].components.map((c, i) => (
                <span key={i} className="px-2 py-0.5 bg-gray-100 text-gray-500 rounded text-[10px] font-mono">
                  {c.type}
                </span>
              ))}
            </div>
          </div>
          <ScreenFrame screen={wireframes[active]} />
        </>
      )}
    </div>
  );
}
