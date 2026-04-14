'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import type { QuestionCategory, Difficulty, SetupConfig, GenerateQuestionResponse } from '@/lib/types';
import { ss, SESSION_KEYS } from '@/lib/types';

const CATEGORIES: { id: QuestionCategory; label: string; description: string; icon: React.ReactNode }[] = [
  {
    id: 'behavioral',
    label: 'Behavioral',
    description: 'Real experience questions using the STAR framework. Leadership, conflict, and impact stories.',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    id: 'case',
    label: 'Case',
    description: 'Market sizing, investment thesis, and go-to-market strategy for digital health and VC.',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    id: 'situational',
    label: 'Situational',
    description: 'Judgment scenarios you will face in VC firms and health startups. What would you do?',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
];

const DIFFICULTIES: { id: Difficulty; label: string; description: string }[] = [
  { id: 'easy', label: 'Easy', description: 'Warm-up questions to build confidence and practice articulation' },
  { id: 'medium', label: 'Medium', description: 'Requires structured thinking and trade-off reasoning' },
  { id: 'hard', label: 'Hard', description: 'Partner-level complexity — ambiguous, no obvious right answer' },
];

const CATEGORY_COLORS: Record<QuestionCategory, string> = {
  behavioral: 'border-indigo-400 bg-indigo-50 text-indigo-700',
  case: 'border-violet-400 bg-violet-50 text-violet-700',
  situational: 'border-sky-400 bg-sky-50 text-sky-700',
};

const DIFFICULTY_COLORS: Record<Difficulty, string> = {
  easy: 'border-emerald-400 bg-emerald-50 text-emerald-700',
  medium: 'border-amber-400 bg-amber-50 text-amber-700',
  hard: 'border-rose-400 bg-rose-50 text-rose-700',
};

export default function SetupPage() {
  const router = useRouter();
  const [category, setCategory] = useState<QuestionCategory>('behavioral');
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleGenerate() {
    setLoading(true);
    setError('');

    const config: SetupConfig = { category, difficulty, jobDescription: jobDescription.trim() || undefined };

    try {
      const res = await fetch('/api/generate-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category, difficulty, jobDescription: config.jobDescription }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error((data as { error?: string }).error || 'Failed to generate question');
      }

      const data: GenerateQuestionResponse = await res.json();
      ss.set(SESSION_KEYS.CONFIG, config);
      ss.set(SESSION_KEYS.QUESTION, data.question);
      ss.clear(SESSION_KEYS.ANSWER, SESSION_KEYS.FEEDBACK);
      router.push('/question');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Nav */}
      <nav className="border-b border-slate-100 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-2xl items-center gap-3 px-6 py-4">
          <Link href="/" className="text-slate-400 hover:text-slate-600">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <span className="text-sm font-semibold text-slate-800">Configure Interview</span>
        </div>
      </nav>

      <main className="mx-auto max-w-2xl px-6 py-10">
        <div className="space-y-8">
          {/* Category */}
          <section>
            <h2 className="mb-4 text-sm font-semibold text-slate-700">Question Type</h2>
            <div className="grid gap-3">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`flex items-start gap-4 rounded-2xl border-2 bg-white p-4 text-left transition-all hover:shadow-sm ${
                    category === cat.id
                      ? CATEGORY_COLORS[cat.id]
                      : 'border-slate-200 text-slate-700'
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl ${
                      category === cat.id ? 'bg-white/70' : 'bg-slate-100'
                    }`}
                  >
                    {cat.icon}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{cat.label}</p>
                    <p className={`mt-0.5 text-xs leading-relaxed ${category === cat.id ? 'opacity-80' : 'text-slate-500'}`}>
                      {cat.description}
                    </p>
                  </div>
                  {category === cat.id && (
                    <svg className="ml-auto h-5 w-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </section>

          {/* Difficulty */}
          <section>
            <h2 className="mb-4 text-sm font-semibold text-slate-700">Difficulty</h2>
            <div className="grid grid-cols-3 gap-3">
              {DIFFICULTIES.map((d) => (
                <button
                  key={d.id}
                  onClick={() => setDifficulty(d.id)}
                  className={`rounded-2xl border-2 p-4 text-left transition-all hover:shadow-sm ${
                    difficulty === d.id
                      ? DIFFICULTY_COLORS[d.id]
                      : 'border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  <p className="text-sm font-semibold">{d.label}</p>
                  <p className={`mt-1 text-xs leading-relaxed ${difficulty === d.id ? 'opacity-80' : 'text-slate-400'}`}>
                    {d.description}
                  </p>
                </button>
              ))}
            </div>
          </section>

          {/* Job Description */}
          <section>
            <h2 className="mb-1 text-sm font-semibold text-slate-700">
              Job Description{' '}
              <span className="font-normal text-slate-400">(optional)</span>
            </h2>
            <p className="mb-3 text-xs text-slate-400">
              Paste the role description to get questions tailored to that specific position.
            </p>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste job description text here (e.g. from LinkedIn, company website)..."
              rows={5}
              className="w-full resize-none rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-700 shadow-sm placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </section>

          {/* Error */}
          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 py-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Generating question...
              </>
            ) : (
              'Generate Question'
            )}
          </button>
        </div>
      </main>
    </div>
  );
}
