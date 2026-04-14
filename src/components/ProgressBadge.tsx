import type { QuestionCategory, Difficulty } from '@/lib/types';

const CATEGORY_LABELS: Record<QuestionCategory, string> = {
  behavioral: 'Behavioral',
  case: 'Case',
  situational: 'Situational',
};

const CATEGORY_COLORS: Record<QuestionCategory, string> = {
  behavioral: 'bg-indigo-100 text-indigo-700',
  case: 'bg-violet-100 text-violet-700',
  situational: 'bg-sky-100 text-sky-700',
};

const DIFFICULTY_COLORS: Record<Difficulty, string> = {
  easy: 'bg-emerald-100 text-emerald-700',
  medium: 'bg-amber-100 text-amber-700',
  hard: 'bg-rose-100 text-rose-700',
};

interface ProgressBadgeProps {
  category: QuestionCategory;
  difficulty: Difficulty;
}

export default function ProgressBadge({ category, difficulty }: ProgressBadgeProps) {
  return (
    <div className="flex items-center gap-2">
      <span
        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${CATEGORY_COLORS[category]}`}
      >
        {CATEGORY_LABELS[category]}
      </span>
      <span
        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium capitalize ${DIFFICULTY_COLORS[difficulty]}`}
      >
        {difficulty}
      </span>
    </div>
  );
}
