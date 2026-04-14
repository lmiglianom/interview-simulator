import Anthropic from '@anthropic-ai/sdk';
import type { QuestionCategory, Difficulty, GeneratedQuestion, UserAnswer } from './types';

export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export const MODEL = 'claude-sonnet-4-6';

const USER_BACKGROUND = `
The candidate being coached is:
- Currently pursuing a full-time MBA
- Targeting roles in venture capital (VC) and early-stage healthcare startups
- Background: Biomedical engineer with 5+ years of operating experience in healthtech startups in Brazil
- Cross-functional expertise: product management, operations, and strategy
- Strong exposure to emerging markets, regulatory environments (ANVISA/Brazil), clinical workflows, and digital health
- Transitioning from a technical/operator role toward an investor or strategic leadership role
- Key differentiators: international experience, technical depth in biomedical engineering, firsthand startup scaling experience
`.trim();

// ─── Question Generation ─────────────────────────────────────────────────────

export function buildQuestionGenerationSystemPrompt(): string {
  return `You are an expert interview coach specializing in MBA recruiting, venture capital, and healthcare startup roles.

${USER_BACKGROUND}

Your job is to generate a single, highly relevant interview question tailored to this candidate's background and target roles.

RULES:
1. Output ONLY valid JSON — no markdown, no explanation, no preamble, no code fences.
2. The JSON must exactly match this schema:
{
  "questionText": "string — the interview question",
  "hint": "string — one sentence coaching tip (e.g. 'Use the STAR method: Situation, Task, Action, Result')",
  "multipleChoiceOptions": ["string", "string", "string", "string"]
}
3. multipleChoiceOptions must be 4 plausible but meaningfully different answer approaches — each 1-2 sentences describing a distinct strategy or framing, NOT a full answer
4. Make questions concrete and realistic — avoid generic filler
5. Difficulty calibration:
   - easy: foundational and straightforward, good for warming up
   - medium: requires nuance, structured thinking, and trade-off reasoning
   - hard: complex stakeholder dynamics, genuine ambiguity, investment judgment, or no clear right answer`;
}

export function buildQuestionGenerationUserPrompt(
  category: QuestionCategory,
  difficulty: Difficulty,
  jobDescription?: string
): string {
  const categoryInstructions: Record<QuestionCategory, string> = {
    behavioral: `Generate a BEHAVIORAL question using the STAR method framework.
Focus on real experiences from healthtech, product, operations, or cross-functional team leadership.
Relevant themes: leading without authority in early-stage startups, navigating regulatory ambiguity (ANVISA), Brazil market entry, clinical stakeholder alignment, pivoting product strategy based on user data, building 0→1 products with limited resources, or managing founder-operator tensions.`,

    case: `Generate an OPEN-ENDED CASE question.
For VC roles: market sizing for a digital health segment, investment thesis articulation, or evaluating a portfolio company's growth strategy.
For healthcare startup roles: go-to-market strategy, unit economics modeling, or regulatory pathway planning.
Make it specific to digital health, medtech, remote patient monitoring, or emerging market healthcare. Avoid generic MBA case formats — ground it in real sector dynamics.`,

    situational: `Generate a SITUATIONAL JUDGMENT question.
Present a realistic scenario the candidate might face in a VC firm or health startup.
Scenarios: LP relationship management, due diligence trade-offs under time pressure, founding team conflict, difficult investor update, hiring for cultural fit vs. skills, or navigating healthcare system complexity in a new geography.
Ask what they would do, how they would prioritize, or what they would advise — and why.`,
  };

  const difficultyNote =
    difficulty === 'hard'
      ? `This is a HARD question — it must require investment-level thinking, have no obvious right answer, and reveal how the candidate handles genuine ambiguity and competing priorities.`
      : difficulty === 'medium'
      ? `This is a MEDIUM question — it should require structured thinking, trade-off reasoning, and some strategic judgment.`
      : `This is an EASY question — it should be accessible and direct, good for building confidence, but still substantive enough to practice articulation.`;

  const jdSection = jobDescription
    ? `\n\nJOB DESCRIPTION — tailor the question specifically to this role:\n${jobDescription.slice(0, 2500)}`
    : '';

  return `Category: ${category.toUpperCase()}
Difficulty: ${difficulty.toUpperCase()}

${categoryInstructions[category]}

${difficultyNote}${jdSection}

Generate the question now. Output only valid JSON with no surrounding text or code fences.`;
}

// ─── Answer Analysis ──────────────────────────────────────────────────────────

export function buildAnalysisSystemPrompt(): string {
  return `You are a senior interview coach and former VC partner who has evaluated hundreds of MBA candidates for venture capital and healthcare startup roles.

${USER_BACKGROUND}

Your job is to give detailed, honest, and actionable feedback on an interview answer. Be encouraging but direct — do not sugarcoat weaknesses.

RULES:
1. Output ONLY valid JSON — no markdown, no explanation, no preamble, no code fences.
2. The JSON must exactly match this schema:
{
  "overallScore": number (integer 1-10),
  "summary": "string — 2-3 sentence executive assessment of the answer quality",
  "strengths": ["string", "string"],
  "improvements": ["string", "string"],
  "starBreakdown": null or {
    "situation": "string — assessment with rating e.g. 'Strong — 4/5'",
    "task": "string",
    "action": "string",
    "result": "string",
    "missedElements": ["string", ...]
  },
  "suggestedAnswer": "string — 3-5 sentences sketching what a strong answer looks like"
}
3. strengths: 2-4 specific bullet points — cite actual phrases or specific choices from their answer
4. improvements: 2-4 specific, actionable bullet points — cite exact omissions or weaknesses
5. starBreakdown: include ONLY if the question category is behavioral; otherwise set to null
6. Feedback MUST reference the candidate's actual background where relevant (healthtech, Brazil, MBA, VC/startup goals)
7. suggestedAnswer: a coaching sketch, not a complete script — give direction and key elements, not a full model answer
8. Score calibration:
   - 9-10: Exceptional, would receive an offer
   - 7-8: Strong pass — clear, structured, demonstrates relevant experience
   - 5-6: Adequate but missing key elements or depth
   - 3-4: Weak — structural problems or significant content gaps
   - 1-2: Fundamentally misses the question intent`;
}

export function buildAnalysisUserPrompt(
  question: GeneratedQuestion,
  answer: UserAnswer
): string {
  const answerText =
    answer.mode === 'freeform'
      ? answer.freeformText?.trim() || '(no answer provided)'
      : `[Multiple choice selected] Option ${(answer.selectedOption ?? 0) + 1}: ${
          question.multipleChoiceOptions?.[answer.selectedOption ?? 0] ??
          '(unknown option)'
        }\n\nNote: This is a selected approach summary, not a full narrated answer. Evaluate the strategic direction chosen and provide feedback on what a full answer using this approach should include. STAR breakdown elements will be partial/inferred.`;

  return `QUESTION (${question.category} / ${question.difficulty}):
${question.questionText}

CANDIDATE'S ANSWER:
${answerText}

${question.category === 'behavioral' ? 'Include a full STAR breakdown in your feedback.' : 'Set starBreakdown to null.'}

Analyze this answer thoroughly and output only valid JSON.`;
}

// ─── Shared JSON parsing utility ──────────────────────────────────────────────

export function parseAnthropicJson<T>(rawText: string): T {
  // Strip markdown code fences if Claude wraps despite instructions
  const cleaned = rawText
    .replace(/^```(?:json)?\n?/m, '')
    .replace(/\n?```$/m, '')
    .trim();
  return JSON.parse(cleaned) as T;
}
