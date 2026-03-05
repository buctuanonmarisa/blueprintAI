import { useState, useCallback, useMemo } from 'react';
import type { ProjectTimeline } from '../../../domain/types';

// ── Editable types ─────────────────────────────────────────────────
interface EditDel  { id: string; name: string; hours: number; }
interface EditMile { id: string; name: string; color: string; deliverables: EditDel[]; }
interface EditData { hoursPerDay: number; daysPerWeek: number; milestones: EditMile[]; }

function uid() { return Math.random().toString(36).slice(2, 9); }

function toEdit(t: ProjectTimeline): EditData {
  return {
    hoursPerDay: t.hoursPerDay,
    daysPerWeek: t.daysPerWeek,
    milestones: t.milestones.map(m => ({
      id: uid(),
      name: m.name,
      color: m.color,
      deliverables: m.deliverables.map(d => ({ id: uid(), name: d.name, hours: d.hours })),
    })),
  };
}

// ── Gantt row type (derived, read-only) ─────────────────────────────
interface GanttRow {
  milestoneId: string;
  deliverableId?: string;
  label: string;
  hours: number;
  days: number;
  startDay: number;
  color: string;
  isPhase: boolean;
}

function buildRows(t: EditData): { rows: GanttRow[]; totalDays: number; totalWeeks: number } {
  const hpd = Math.max(1, t.hoursPerDay);
  const dpw = Math.max(1, t.daysPerWeek);
  const rows: GanttRow[] = [];
  let cursor = 0;

  for (const m of t.milestones) {
    const phaseStart = cursor;
    let phaseHours = 0;
    const dRows: GanttRow[] = [];

    for (const d of m.deliverables) {
      const h = Math.max(1, d.hours);
      const days = Math.max(1, Math.ceil(h / hpd));
      dRows.push({ milestoneId: m.id, deliverableId: d.id, label: d.name, hours: h, days, startDay: cursor, color: m.color, isPhase: false });
      cursor += days;
      phaseHours += h;
    }

    rows.push({ milestoneId: m.id, label: m.name, hours: phaseHours, days: cursor - phaseStart, startDay: phaseStart, color: m.color, isPhase: true });
    rows.push(...dRows);
  }

  const totalDays = Math.max(1, cursor);
  return { rows, totalDays, totalWeeks: Math.max(1, Math.ceil(totalDays / dpw)) };
}

// ── Constants ──────────────────────────────────────────────────────
const LABEL_W  = 310;
const ROW_H    = 36;
const MIN_WCOL = 80; // min px per week column

const PRESET_COLORS = [
  '#6366f1','#8b5cf6','#a855f7','#ec4899',
  '#ef4444','#f97316','#f59e0b','#10b981',
  '#0ea5e9','#3b82f6','#64748b','#84cc16',
];

// ── Week header ────────────────────────────────────────────────────
function WeekHeader({ totalWeeks, daysPerWeek, totalDays }: { totalWeeks: number; daysPerWeek: number; totalDays: number }) {
  return (
    <div className="flex h-full" style={{ minWidth: `${totalWeeks * MIN_WCOL}px` }}>
      {[...Array(totalWeeks)].map((_, w) => {
        const s = w * daysPerWeek;
        const e = Math.min(s + daysPerWeek, totalDays);
        return (
          <div key={w}
            className={`text-center text-[10px] font-semibold border-r border-gray-200 flex items-center justify-center flex-shrink-0 ${w % 2 === 0 ? 'bg-slate-100 text-slate-600' : 'bg-slate-50 text-slate-500'}`}
            style={{ width: `${((e - s) / totalDays) * 100}%` }}>
            Wk {w + 1}
          </div>
        );
      })}
    </div>
  );
}

// ── Gantt bar ──────────────────────────────────────────────────────
function GanttBar({ row, totalDays, daysPerWeek, totalWeeks }: {
  row: GanttRow; totalDays: number; daysPerWeek: number; totalWeeks: number;
}) {
  const leftPct = (row.startDay / totalDays) * 100;
  const wPct    = Math.max(0.4, (row.days / totalDays) * 100);
  const s       = Math.floor(row.startDay / daysPerWeek) + 1;
  const e       = Math.ceil((row.startDay + row.days) / daysPerWeek);

  return (
    <div className="relative h-full" style={{ minWidth: `${totalWeeks * MIN_WCOL}px` }}>
      {/* Alternating week stripes */}
      {[...Array(totalWeeks)].map((_, w) => {
        const ws = w * daysPerWeek, we = Math.min(ws + daysPerWeek, totalDays);
        return (
          <div key={w}
            className={`absolute top-0 bottom-0 ${w % 2 === 0 ? 'bg-slate-50' : 'bg-white'}`}
            style={{ left: `${(ws / totalDays) * 100}%`, width: `${((we - ws) / totalDays) * 100}%` }}
          />
        );
      })}
      {/* Bar */}
      <div
        className="absolute top-1/2 -translate-y-1/2 rounded flex items-center px-1.5 overflow-hidden whitespace-nowrap transition-all duration-200"
        style={{
          left: `${leftPct}%`,
          width: `${wPct}%`,
          height: row.isPhase ? '62%' : '58%',
          backgroundColor: row.color,
          opacity: row.isPhase ? 0.22 : 0.82,
          border: `1.5px solid ${row.color}`,
          boxShadow: row.isPhase ? 'none' : `0 1px 4px ${row.color}55`,
        }}
        title={`${row.label} · ${row.hours}h · ${row.days} day${row.days !== 1 ? 's' : ''} · Wk${s}–${e}`}
      >
        {!row.isPhase && (
          <span className="text-[9px] font-bold text-white drop-shadow truncate">{row.days}d</span>
        )}
      </div>
    </div>
  );
}

// ── Main component ─────────────────────────────────────────────────
export default function GanttPanel({ timeline: initial }: { timeline: ProjectTimeline }) {
  const [data, setData] = useState<EditData>(() => toEdit(initial));

  const { rows, totalDays, totalWeeks } = useMemo(() => buildRows(data), [data]);

  // Map milestoneId / deliverableId → GanttRow for bar lookup
  const rowMap = useMemo(() => {
    const m = new Map<string, GanttRow>();
    for (const r of rows) {
      if (r.isPhase) m.set(r.milestoneId, r);
      else if (r.deliverableId) m.set(r.deliverableId, r);
    }
    return m;
  }, [rows]);

  // ── Mutations ──────────────────────────────────────────────────
  const setMiles = useCallback((fn: (ms: EditMile[]) => EditMile[]) =>
    setData(d => ({ ...d, milestones: fn(d.milestones) })), []);

  const updMile = useCallback((mId: string, patch: Partial<EditMile>) =>
    setMiles(ms => ms.map(m => m.id === mId ? { ...m, ...patch } : m)), [setMiles]);

  const updDel = useCallback((mId: string, dId: string, patch: Partial<EditDel>) =>
    setMiles(ms => ms.map(m => m.id === mId
      ? { ...m, deliverables: m.deliverables.map(d => d.id === dId ? { ...d, ...patch } : d) }
      : m)), [setMiles]);

  const addDel = useCallback((mId: string) =>
    setMiles(ms => ms.map(m => m.id === mId
      ? { ...m, deliverables: [...m.deliverables, { id: uid(), name: 'New Task', hours: 8 }] }
      : m)), [setMiles]);

  const removeDel = useCallback((mId: string, dId: string) =>
    setMiles(ms => ms.map(m => m.id === mId
      ? { ...m, deliverables: m.deliverables.filter(d => d.id !== dId) }
      : m)), [setMiles]);

  const addMile = useCallback(() =>
    setMiles(ms => [...ms, {
      id: uid(),
      name: `Phase ${ms.length + 1}`,
      color: PRESET_COLORS[ms.length % PRESET_COLORS.length],
      deliverables: [{ id: uid(), name: 'New Task', hours: 8 }],
    }]), [setMiles]);

  const removeMile = useCallback((mId: string) =>
    setMiles(ms => ms.filter(m => m.id !== mId)), [setMiles]);

  // ── Derived stats ──────────────────────────────────────────────
  const totalHours = data.milestones.flatMap(m => m.deliverables).reduce((s, d) => s + d.hours, 0);
  const totalMonths = (totalDays / Math.max(1, data.daysPerWeek) / 4.33).toFixed(1);

  return (
    <div className="p-6 bg-white border rounded-xl shadow-sm space-y-4">

      {/* ── Header ───────────────────────────────────────────── */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Project Timeline</h3>
          <span className="text-[10px] bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full border border-indigo-100 font-medium">Editable</span>
        </div>

        {/* Inline settings + reset */}
        <div className="flex items-center gap-3 text-xs text-gray-500">
          <label className="flex items-center gap-1 cursor-pointer">
            <input type="number" min="1" max="24" value={data.hoursPerDay}
              onChange={e => { const v = parseInt(e.target.value); if (v >= 1 && v <= 24) setData(d => ({ ...d, hoursPerDay: v })); }}
              className="w-8 text-right border-b border-gray-300 focus:border-indigo-400 outline-none bg-transparent font-semibold text-gray-700 tabular-nums" />
            <span>h/day</span>
          </label>
          <span className="text-gray-300">·</span>
          <label className="flex items-center gap-1 cursor-pointer">
            <input type="number" min="1" max="7" value={data.daysPerWeek}
              onChange={e => { const v = parseInt(e.target.value); if (v >= 1 && v <= 7) setData(d => ({ ...d, daysPerWeek: v })); }}
              className="w-6 text-right border-b border-gray-300 focus:border-indigo-400 outline-none bg-transparent font-semibold text-gray-700 tabular-nums" />
            <span>days/wk</span>
          </label>
          <button onClick={() => setData(toEdit(initial))}
            className="flex items-center gap-1 px-2 py-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            title="Reset to original">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Reset
          </button>
        </div>
      </div>

      {/* ── Stats ────────────────────────────────────────────── */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: 'Total Hours', value: `${totalHours}h`, icon: '⏱' },
          { label: 'Working Days', value: `${totalDays}d`, icon: '📅' },
          { label: 'Weeks', value: `${totalWeeks} wks`, icon: '🗓' },
          { label: 'Est. Months', value: `${totalMonths} mo`, icon: '📊' },
        ].map(({ label, value, icon }) => (
          <div key={label} className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center">
            <div className="text-lg leading-none mb-0.5">{icon}</div>
            <div className="text-sm font-bold text-gray-800">{value}</div>
            <div className="text-[10px] text-gray-500">{label}</div>
          </div>
        ))}
      </div>

      {/* ── Gantt chart ───────────────────────────────────────── */}
      <div className="overflow-auto rounded-xl border border-slate-200">
        <div style={{ minWidth: `${LABEL_W + totalWeeks * MIN_WCOL}px` }}>

          {/* Column header */}
          <div className="flex border-b-2 border-slate-200 sticky top-0 z-10 bg-slate-100" style={{ height: 30 }}>
            <div className="flex-shrink-0 flex items-center px-3 text-xs font-semibold text-slate-600 border-r border-slate-200"
              style={{ width: LABEL_W }}>
              Task
            </div>
            <div className="flex-1 overflow-hidden">
              <WeekHeader totalWeeks={totalWeeks} daysPerWeek={data.daysPerWeek} totalDays={totalDays} />
            </div>
          </div>

          {/* Empty state */}
          {data.milestones.length === 0 && (
            <div className="text-center py-10 text-sm text-gray-400">
              No phases yet. Click <span className="font-medium text-indigo-500">+ Add Phase</span> below to get started.
            </div>
          )}

          {/* Rows */}
          {data.milestones.map(m => {
            const phaseRow = rowMap.get(m.id);
            return (
              <div key={m.id}>

                {/* ── Phase header row ──────────────────────── */}
                <div className="flex border-b border-slate-200 bg-slate-50 group/phase" style={{ height: ROW_H }}>
                  <div className="flex-shrink-0 flex items-center gap-1.5 px-2 border-r border-slate-100 overflow-hidden"
                    style={{ width: LABEL_W }}>
                    {/* Color picker */}
                    <input type="color" value={m.color}
                      onChange={e => updMile(m.id, { color: e.target.value })}
                      className="cursor-pointer flex-shrink-0 rounded"
                      style={{ width: 16, height: 16, padding: 1, border: '1px solid #e2e8f0' }}
                      title="Change phase color" />
                    {/* Phase name input */}
                    <input type="text" value={m.name}
                      onChange={e => updMile(m.id, { name: e.target.value })}
                      className="flex-1 min-w-0 text-xs font-semibold text-gray-700 bg-transparent outline-none truncate
                        border-b border-transparent focus:border-indigo-400 hover:border-gray-300 transition-colors py-0.5"
                      placeholder="Phase name" />
                    {/* Phase total hours (read-only) */}
                    {phaseRow && (
                      <span className="text-[10px] text-gray-400 flex-shrink-0 tabular-nums whitespace-nowrap">
                        {phaseRow.hours}h
                      </span>
                    )}
                    {/* Add task button (shown on hover) */}
                    <button onClick={() => addDel(m.id)}
                      className="flex-shrink-0 w-5 h-5 rounded flex items-center justify-center
                        text-indigo-500 hover:bg-indigo-100 transition-colors
                        opacity-0 group-hover/phase:opacity-100"
                      title="Add task to this phase">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                    {/* Remove phase button (shown on hover) */}
                    <button onClick={() => removeMile(m.id)}
                      className="flex-shrink-0 w-5 h-5 rounded flex items-center justify-center
                        text-red-400 hover:bg-red-50 transition-colors
                        opacity-0 group-hover/phase:opacity-100"
                      title="Remove this phase">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <div className="flex-1 overflow-hidden">
                    {phaseRow && <GanttBar row={phaseRow} totalDays={totalDays} daysPerWeek={data.daysPerWeek} totalWeeks={totalWeeks} />}
                  </div>
                </div>

                {/* ── Deliverable rows ──────────────────────── */}
                {m.deliverables.map(d => {
                  const dRow = rowMap.get(d.id);
                  return (
                    <div key={d.id}
                      className="flex border-b border-slate-100 last:border-0 bg-white hover:bg-indigo-50/30 group/del transition-colors"
                      style={{ height: ROW_H }}>
                      <div className="flex-shrink-0 flex items-center gap-1 pl-7 pr-2 border-r border-slate-100 overflow-hidden"
                        style={{ width: LABEL_W }}>
                        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 transition-colors" style={{ backgroundColor: m.color }} />
                        {/* Task name input */}
                        <input type="text" value={d.name}
                          onChange={e => updDel(m.id, d.id, { name: e.target.value })}
                          className="flex-1 min-w-0 text-[11px] text-gray-600 bg-transparent outline-none truncate
                            border-b border-transparent focus:border-indigo-400 hover:border-gray-300 transition-colors py-0.5"
                          placeholder="Task name" />
                        {/* Hours input */}
                        <input type="number" value={d.hours} min="1"
                          onChange={e => { const h = parseInt(e.target.value); if (!isNaN(h) && h >= 1) updDel(m.id, d.id, { hours: h }); }}
                          className="w-10 text-right text-[10px] text-gray-500 bg-transparent outline-none tabular-nums flex-shrink-0
                            border-b border-transparent focus:border-indigo-400 hover:border-gray-300 transition-colors" />
                        <span className="text-[10px] text-gray-400 flex-shrink-0">h</span>
                        {/* Remove button (shown on hover) */}
                        <button onClick={() => removeDel(m.id, d.id)}
                          className="flex-shrink-0 w-4 h-4 rounded flex items-center justify-center
                            text-red-400 hover:bg-red-50 transition-colors
                            opacity-0 group-hover/del:opacity-100 ml-0.5"
                          title="Remove task">
                          <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                      <div className="flex-1 overflow-hidden">
                        {dRow && <GanttBar row={dRow} totalDays={totalDays} daysPerWeek={data.daysPerWeek} totalWeeks={totalWeeks} />}
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Footer actions ────────────────────────────────────── */}
      <div className="flex items-center justify-between">
        <button onClick={addMile}
          className="flex items-center gap-1.5 text-xs text-indigo-600 hover:text-indigo-800 font-medium
            px-3 py-1.5 rounded-lg hover:bg-indigo-50 border border-dashed border-indigo-200 hover:border-indigo-300 transition-colors">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          Add Phase
        </button>
        <p className="text-xs text-gray-400">Click names or hours to edit · hover rows for ＋ / × actions</p>
      </div>
    </div>
  );
}
