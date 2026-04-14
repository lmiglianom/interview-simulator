'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import FeedbackPanel from '@/components/FeedbackPanel';
import ProgressBadge from '@/components/ProgressBadge';
import type {
  FeedbackResult,
  GeneratedQuestion,
  SetupConfig,
  GenerateQuestionResponse,
} from '@/lib/types';
import { ss, SESSION_KEYS } from '@/lib/types';

export default function FeedbackPage() {
  const router = useRouter();
  const [feedback, setFeedback] = useState<FeedbackResult | null>(null);
  const [question, setQuestion] = useState<GeneratedQuestion | null>(null);
  const [config, setConfig] = useState<SetupConfig | null>(null);
  const [loadingNew, setLoadingNew] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const f = ss.get<FeedbackResult>(SESSION_KEYS.FEEDBACK);
    const q = ss.get<GeneratedQuestion>(SESSION_KEYS.QUESTION);
    const c = ss.get<SetupConfig>(SESSION_KEYS.CONFIG);

    if (!f || !q || !c) {
      router.replace('/setup');
      return;
    }
    setFeedback(f);
    setQuestion(q);
    setConfig(c);
  }, [router]);

  function handleTryAnother() {
    ss.clear(SESSION_KEYS.QUESTION, SESSION_KEYS.ANSWER, SESSION_KEYS.FEEDBACK);
    router.push('/setup');
  }

  async function handleSameCategory() {
    if (!config) return;
    setLoadingNew(true);
    setError('');

    try {
      const res = await fetch('/api/generate-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: config.category,
          difficulty: config.difficulty,
          jobDescription: config.jobDescription,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error((data as { error?: string }).error || 'Failed to generate question');
      }

      const data: GenerateQuestionResponse = await res.json();
      ss.set(SESSION_KEYS.QUESTION, data.question);
      ss.clear(SESSION_KEYS.ANSWER, SESSION_KEYS.FEEDBACK);
      router.push('/question');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoadingNew(false);
    }
  }

  if (!feedback || !question || !config) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Nav */}
      <nav className="border-b border-slate-100 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <Link href="/question" className="text-slate-400 hover:text-slate-600">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <span className="text-sm font-semibold text-slate-800">Your Feedback</span>
          </div>
          <ProgressBadge category={question.category} difficulty={question.difficulty} />
        </div>
      </nav>

      <main className="mx-auto max-w-2xl px-6 py-10">
        <div className="space-y-8">
          {/* Question recap */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-400">Question</p>
            <p className="text-sm leading-relaxed text-slate-700">{question.questionText}</p>
          </div>

          <FeedbackPanel feedback={feedback} category={question.category} />

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
              {error}
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={handleSameCategory}
              disabled={loadingNew}
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-indigo-600 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 disabled:opacity-60"
            >
              {loadingNew ? (
                <>
                  <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Generating...
                </>
              ) : (
                'Next Question (Same Type)'
              )}
            </button>
            <button
              onClick={handleTryAnother}
              className="flex flex-1 items-center justify-center rounded-2xl border border-slate-200 bg-white py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
            >
              Change Setup
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
