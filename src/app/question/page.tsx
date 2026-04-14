'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import QuestionCard from '@/components/QuestionCard';
import ProgressBadge from '@/components/ProgressBadge';
import type {
  GeneratedQuestion,
  SetupConfig,
  AnswerMode,
  UserAnswer,
  AnalyzeAnswerResponse,
} from '@/lib/types';
import { ss, SESSION_KEYS } from '@/lib/types';

export default function QuestionPage() {
  const router = useRouter();
  const [question, setQuestion] = useState<GeneratedQuestion | null>(null);
  const [config, setConfig] = useState<SetupConfig | null>(null);
  const [answerMode, setAnswerMode] = useState<AnswerMode>('freeform');
  const [freeformText, setFreeformText] = useState('');
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const q = ss.get<GeneratedQuestion>(SESSION_KEYS.QUESTION);
    const c = ss.get<SetupConfig>(SESSION_KEYS.CONFIG);
    if (!q || !c) {
      router.replace('/setup');
      return;
    }
    setQuestion(q);
    setConfig(c);
  }, [router]);

  const canSubmit =
    answerMode === 'freeform'
      ? freeformText.trim().length >= 20
      : selectedOption !== null;

  async function handleSubmit() {
    if (!question || !canSubmit) return;
    setLoading(true);
    setError('');

    const answer: UserAnswer = {
      mode: answerMode,
      freeformText: answerMode === 'freeform' ? freeformText : undefined,
      selectedOption: answerMode === 'multiple-choice' ? selectedOption! : undefined,
    };

    try {
      const res = await fetch('/api/analyze-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, answer }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error((data as { error?: string }).error || 'Failed to analyze answer');
      }

      const data: AnalyzeAnswerResponse = await res.json();
      ss.set(SESSION_KEYS.ANSWER, answer);
      ss.set(SESSION_KEYS.FEEDBACK, data.feedback);
      router.push('/feedback');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  if (!question || !config) {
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
            <Link href="/setup" className="text-slate-400 hover:text-slate-600">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <span className="text-sm font-semibold text-slate-800">Your Question</span>
          </div>
          <ProgressBadge category={question.category} difficulty={question.difficulty} />
        </div>
      </nav>

      <main className="mx-auto max-w-2xl px-6 py-10">
        <div className="space-y-6">
          <QuestionCard
            question={question}
            answerMode={answerMode}
            onAnswerModeChange={setAnswerMode}
            freeformText={freeformText}
            onFreeformChange={setFreeformText}
            selectedOption={selectedOption}
            onOptionSelect={setSelectedOption}
          />

          {answerMode === 'freeform' && freeformText.trim().length > 0 && freeformText.trim().length < 20 && (
            <p className="text-xs text-slate-400">
              Keep going — a bit more detail helps the AI give you better feedback.
            </p>
          )}

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
              {error}
            </div>
          )}

          <button
            onClick={handleSubmit}
            disabled={!canSubmit || loading}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 py-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? (
              <>
                <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Analyzing your answer...
              </>
            ) : (
              'Submit Answer'
            )}
          </button>
        </div>
      </main>
    </div>
  );
}
