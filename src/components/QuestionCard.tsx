'use client';

import type { GeneratedQuestion, AnswerMode } from '@/lib/types';

interface QuestionCardProps {
  question: GeneratedQuestion;
  answerMode: AnswerMode;
  onAnswerModeChange: (mode: AnswerMode) => void;
  freeformText: string;
  onFreeformChange: (text: string) => void;
  selectedOption: number | null;
  onOptionSelect: (index: number) => void;
}

const MAX_CHARS = 2000;

export default function QuestionCard({
  question,
  answerMode,
  onAnswerModeChange,
  freeformText,
  onFreeformChange,
  selectedOption,
  onOptionSelect,
}: QuestionCardProps) {
  return (
    <div className="space-y-6">
      {/* Question */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        {question.hint && (
          <p className="mb-3 text-xs font-medium uppercase tracking-wide text-indigo-500">
            {question.hint}
          </p>
        )}
        <p className="text-lg font-medium leading-relaxed text-slate-800">
          {question.questionText}
        </p>
      </div>

      {/* Answer mode toggle */}
      <div className="flex rounded-xl border border-slate-200 bg-slate-100 p-1">
        <button
          onClick={() => onAnswerModeChange('freeform')}
          className={`flex-1 rounded-lg py-2 text-sm font-medium transition-all ${
            answerMode === 'freeform'
              ? 'bg-white text-indigo-700 shadow-sm'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Write Answer
        </button>
        <button
          onClick={() => onAnswerModeChange('multiple-choice')}
          className={`flex-1 rounded-lg py-2 text-sm font-medium transition-all ${
            answerMode === 'multiple-choice'
              ? 'bg-white text-indigo-700 shadow-sm'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Multiple Choice
        </button>
      </div>

      {/* Freeform input */}
      {answerMode === 'freeform' && (
        <div className="relative">
          <textarea
            value={freeformText}
            onChange={(e) => onFreeformChange(e.target.value.slice(0, MAX_CHARS))}
            placeholder={
              question.category === 'behavioral'
                ? 'Start with the Situation: describe when and where this happened, who was involved, and what the context was...'
                : 'Share your thinking, approach, and reasoning...'
            }
            rows={8}
            className="w-full resize-none rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-700 shadow-sm placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
          />
          <div className="mt-1.5 flex justify-end">
            <span
              className={`text-xs ${
                freeformText.length >= MAX_CHARS * 0.9
                  ? 'text-amber-500'
                  : 'text-slate-400'
              }`}
            >
              {freeformText.length}/{MAX_CHARS}
            </span>
          </div>
        </div>
      )}

      {/* Multiple choice */}
      {answerMode === 'multiple-choice' && question.multipleChoiceOptions && (
        <div className="space-y-3">
          {question.multipleChoiceOptions.map((option, i) => (
            <button
              key={i}
              onClick={() => onOptionSelect(i)}
              className={`w-full rounded-2xl border p-4 text-left text-sm leading-relaxed transition-all ${
                selectedOption === i
                  ? 'border-indigo-400 bg-indigo-50 text-indigo-800 shadow-sm ring-2 ring-indigo-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-start gap-3">
                <span
                  className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border text-xs font-medium ${
                    selectedOption === i
                      ? 'border-indigo-500 bg-indigo-500 text-white'
                      : 'border-slate-300 text-slate-500'
                  }`}
                >
                  {String.fromCharCode(65 + i)}
                </span>
                <span>{option}</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
