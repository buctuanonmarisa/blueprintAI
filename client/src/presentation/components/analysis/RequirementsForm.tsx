import { useState, useRef } from 'react';

interface Props {
  onSubmit: (requirements: string) => void;
  isLoading: boolean;
}

const SAMPLE = `Build an AI-Powered Tenant Screening System for a mid-sized property management company managing 500+ residential units across 12 properties.

Key stakeholders: Property Manager (Lisa), Leasing Agents, Rental Applicants, IT Team, Compliance Officer.

Business Rules:
- Credit score must be ≥ 650 (hard cutoff); applicants below 600 are auto-denied; 600–649 flagged for manual review.
- Monthly income must be ≥ 2.5× the monthly rent (verified against pay stubs, bank statements, or tax returns).
- Employment must be verified: full-time preferred; part-time or self-employed accepted with additional income documentation.
- Rental history: no evictions in the past 5 years; more than 3 late payments in the last 12 months flagged for review.
- AI must detect missing required documents and notify applicants before running the screening.

Requirements:
- Applicants submit online applications with personal info, employment details, and document uploads (ID, pay stubs, bank statements).
- AI analyzes uploaded documents using OCR to extract income and employment data automatically.
- System integrates with a credit bureau API (Experian or TransUnion) to pull credit scores and reports.
- Automated scoring engine evaluates all criteria and produces a pass / borderline / fail decision.
- Leasing agents can review borderline cases via a dashboard and override decisions with written notes.
- A detailed screening report is generated for each applicant and shared with the leasing agent and property manager.
- Applicants receive real-time status updates and notifications via email and SMS.
- All screening data must be stored securely and comply with the Fair Housing Act and FCRA regulations.
- Admin panel allows property managers to configure screening thresholds per property.

Out of scope: Lease generation and e-signing, rent collection, maintenance requests, tenant portal post-move-in.

Constraints: Must integrate with existing property management system (Yardi), deploy on AWS, retain screening records for 7 years for compliance.`;

export default function RequirementsForm({ onSubmit, isLoading }: Props) {
  const [text, setText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim().length >= 10) onSubmit(text.trim());
  };

  const loadSample = () => {
    setText(SAMPLE);
    textareaRef.current?.focus();
  };

  const charCount = text.length;
  const isValid = charCount >= 10 && charCount <= 10000;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-gray-700">
          Project Requirements
        </label>
        <button
          type="button"
          onClick={loadSample}
          disabled={isLoading}
          className="text-xs text-primary-600 hover:text-primary-800 font-medium transition-colors disabled:opacity-40"
        >
          Load sample requirements
        </button>
      </div>

      <div className="relative">
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={isLoading}
          placeholder="Paste your project requirements here…&#10;&#10;Describe the project goals, features, stakeholders, constraints, and any other relevant context. The more detail you provide, the better the analysis."
          className="w-full h-72 px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-900 text-sm leading-relaxed placeholder:text-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:opacity-50 disabled:bg-gray-50 transition-colors"
          maxLength={10000}
        />
        <div className="absolute bottom-3 right-3 text-xs text-gray-400">
          <span className={charCount > 9000 ? 'text-orange-500' : ''}>{charCount.toLocaleString()}</span>
          <span> / 10,000</span>
        </div>
      </div>

      {charCount > 0 && charCount < 10 && (
        <p className="text-xs text-red-500">Please provide at least 10 characters of requirements.</p>
      )}

      <button
        type="submit"
        disabled={!isValid || isLoading}
        className="w-full btn-primary py-3.5 text-base font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
      >
        {isLoading ? (
          <>
            <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Analyzing…
          </>
        ) : (
          <>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            Analyze Requirements
          </>
        )}
      </button>
    </form>
  );
}
