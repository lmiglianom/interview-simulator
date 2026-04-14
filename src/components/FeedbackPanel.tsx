import type { FeedbackResult, QuestionCategory } from '@/lib/types';

interface FeedbackPanelProps {
  feedback: FeedbackResult;
  category: QuestionCategory;
}

const SCORE_COLORS: Record<string, string> = {
  high: 'text-emerald-600 bg-emerald-50 ring-emerald-200',
  medium: 'text-amber-600 bg-amber-50 ring-amber-200',
  low: 'text-rose-600 bg-rose-50 ring-rose-200',
};

function getScoreTier(score: number): string {
  if (score >= 8) return 'high';
  if (score >= 5) return 'medium';
  return 'low';
}

function getScoreLabel(score: number): string {
  if (score >= 9) return 'Exceptional';
  if (score >= 7) return 'Strong Pass';
  if (score >= 5) return 'Adequate';
  if (score >= 3) return 'Needs Work';
  return 'Missed the Mark';
}

export default function FeedbackPanel({ feedback, category }: FeedbackPanelProps) {
  const tier = getScoreTier(feedback.overallScore);
  const colors = SCORE_COLORS[tier];

  return (
    <div className="space-y-6">
      {/* Score */}
      <div className="flex items-center gap-4">
        <div
          className={`flex h-20 w-20 flex-shrink-0 flex-col items-center justify-center rounded-2xl ring-2 ${colors}`}
        >
          <span className="text-3xl font-bold">{feedback.overallScore}</span>
          <span className="text-xs font-medium">/10</span>
        </div>
        <div>
          <p className={`text-lg font-semibold ${colors.split(' ')[0]}`}>
            {getScoreLabel(feedback.overallScore)}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">{feedback.summary}</p>
        </div>
      </div>

      {/* Strengths */}
      <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-emerald-800">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          What You Did Well
        </h3>
        <ul className="space-y-2">
          {feedback.strengths.map((s, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-emerald-700">
              <span className="mt-0.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-500" />
              {s}
            </li>
          ))}
        </ul>
      </div>

      {/* Improvements */}
      <div className="rounded-2xl border border-amber-100 bg-amber-50 p-5">
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-amber-800">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Areas for Improvement
        </h3>
        <ul className="space-y-2">
          {feedback.improvements.map((s, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-amber-700">
              <span className="mt-0.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-amber-500" />
              {s}
            </li>
          ))}
        </ul>
      </div>

      {/* STAR Breakdown — behavioral only */}
      {category === 'behavioral' && feedback.starBreakdown && (
        <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
          <h3 className="mb-4 text-sm font-semibold text-indigo-800">STAR Framework Breakdown</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {(['situation', 'task', 'action', 'result'] as const).map((key) => (
              <div key={key} className="rounded-xl bg-white p-3 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
                  {key}
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  {feedback.starBreakdown![key]}
                </p>
              </div>
            ))}
          </div>
          {feedback.starBreakdown.missedElements.length > 0 && (
            <div className="mt-3">
              <p className="mb-1.5 text-xs font-semibold text-indigo-700">Key elements to add:</p>
              <ul className="flex flex-wrap gap-2">
                {feedback.starBreakdown.missedElements.map((el, i) => (
                  <li
                    key={i}
                    className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs text-indigo-700"
                  >
                    {el}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Suggested Answer */}
      <details className="group rounded-2xl border border-slate-200 bg-white">
        <summary className="flex cursor-pointer list-none items-center justify-between p-5 text-sm font-semibold text-slate-700">
          <span className="flex items-center gap-2">
            <svg className="h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            Model Answer Direction
          </span>
          <svg
            className="h-4 w-4 text-slate-400 transition-transform group-open:rotate-180"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </summary>
        <div className="border-t border-slate-100 px-5 pb-5 pt-4">
          <p className="text-sm leading-relaxed text-slate-600">{feedback.suggestedAnswer}</p>
        </div>
      </details>
    </div>
  );
}
