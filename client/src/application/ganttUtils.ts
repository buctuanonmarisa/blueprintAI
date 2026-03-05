import type { Milestone } from '../domain/types';

export function getMilestoneHours(m: Milestone): number {
  return m.deliverables.reduce((s, d) => s + (d.hours || 0), 0);
}

export function getMilestoneWeeks(m: Milestone, hoursPerDay: number, daysPerWeek: number): number {
  const h = getMilestoneHours(m);
  if (h === 0) return 0;
  return Math.ceil(h / hoursPerDay / daysPerWeek);
}

export function getMilestoneDays(m: Milestone, hoursPerDay: number): number {
  return Math.ceil(getMilestoneHours(m) / hoursPerDay);
}

export function getTotalWeeks(milestones: Milestone[], hoursPerDay: number, daysPerWeek: number): number {
  return milestones.reduce((s, m) => s + getMilestoneWeeks(m, hoursPerDay, daysPerWeek), 0);
}

export function getTotalHours(milestones: Milestone[]): number {
  return milestones.reduce((s, m) => s + getMilestoneHours(m), 0);
}

export interface TimelineEntry {
  milestone: Milestone;
  startWeek: number;
  durationWeeks: number;
  endWeek: number;
  hours: number;
}

export function getTimeline(
  milestones: Milestone[],
  hoursPerDay: number,
  daysPerWeek: number,
): TimelineEntry[] {
  let startWeek = 0;
  return milestones.map((m) => {
    const dw = getMilestoneWeeks(m, hoursPerDay, daysPerWeek);
    const entry: TimelineEntry = {
      milestone: m,
      startWeek,
      durationWeeks: dw,
      endWeek: startWeek + dw,
      hours: getMilestoneHours(m),
    };
    startWeek += dw;
    return entry;
  });
}

export function getEndDate(startDate: string, totalWeeks: number, daysPerWeek: number): Date {
  const start = new Date(startDate + 'T00:00:00');
  const totalDays = totalWeeks * daysPerWeek;
  let added = 0;
  const d = new Date(start);
  while (added < totalDays) {
    d.setDate(d.getDate() + 1);
    const dow = d.getDay();
    if (dow !== 0 && dow !== 6) added++;
  }
  return d;
}

export function weekStartDate(startDate: string, weekIndex: number): Date {
  const d = new Date(startDate + 'T00:00:00');
  d.setDate(d.getDate() + weekIndex * 7);
  return d;
}

export function getCurrentWeekIndex(startDate: string): number {
  const start = new Date(startDate + 'T00:00:00');
  const today = new Date();
  const diff = today.getTime() - start.getTime();
  if (diff < 0) return -1;
  return Math.floor(diff / (7 * 24 * 3600 * 1000));
}

export function formatDate(d: Date): string {
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatDateShort(d: Date): string {
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
