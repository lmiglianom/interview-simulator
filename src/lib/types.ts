export type QuestionCategory = 'behavioral' | 'case' | 'situational';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type AnswerMode = 'freeform' | 'multiple-choice';

export interface SetupConfig {
  category: QuestionCategory;
  difficulty: Difficulty;
  jobDescription?: string;
}

export interface GeneratedQuestion {
  questionText: string;
  hint?: string;
  multipleChoiceOptions?: string[];
  category: QuestionCategory;
  difficulty: Difficulty;
}

export interface UserAnswer {
  mode: AnswerMode;
  freeformText?: string;
  selectedOption?: number;
}

export interface StarBreakdown {
  situation: string;
  task: string;
  action: string;
  result: string;
  missedElements: string[];
}

export interface FeedbackResult {
  overallScore: number;
  summary: string;
  strengths: string[];
  improvements: string[];
  starBreakdown?: StarBreakdown | null;
  suggestedAnswer: string;
}

// API shapes
export interface GenerateQuestionRequest {
  category: QuestionCategory;
  difficulty: Difficulty;
  jobDescription?: string;
}

export interface GenerateQuestionResponse {
  question: GeneratedQuestion;
}

export interface AnalyzeAnswerRequest {
  question: GeneratedQuestion;
  answer: UserAnswer;
}

export interface AnalyzeAnswerResponse {
  feedback: FeedbackResult;
}

// sessionStorage utility
export const ss = {
  get: <T>(key: string): T | null => {
    if (typeof window === 'undefined') return null;
    const v = sessionStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : null;
  },
  set: (key: string, value: unknown): void => {
    if (typeof window === 'undefined') return;
    sessionStorage.setItem(key, JSON.stringify(value));
  },
  clear: (...keys: string[]): void => {
    if (typeof window === 'undefined') return;
    keys.forEach((k) => sessionStorage.removeItem(k));
  },
};

export const SESSION_KEYS = {
  CONFIG: 'interview_config',
  QUESTION: 'current_question',
  ANSWER: 'user_answer',
  FEEDBACK: 'feedback',
} as const;
