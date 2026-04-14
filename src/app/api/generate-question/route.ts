import { NextRequest, NextResponse } from 'next/server';
import {
  anthropic,
  MODEL,
  buildQuestionGenerationSystemPrompt,
  buildQuestionGenerationUserPrompt,
  parseAnthropicJson,
} from '@/lib/anthropic';
import type { GenerateQuestionRequest, GeneratedQuestion } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const body: GenerateQuestionRequest = await req.json();
    const { category, difficulty, jobDescription } = body;

    if (!category || !difficulty) {
      return NextResponse.json(
        { error: 'category and difficulty are required' },
        { status: 400 }
      );
    }

    const message = await anthropic.messages.create({
      model: MODEL,
      max_tokens: 1024,
      system: buildQuestionGenerationSystemPrompt(),
      messages: [
        {
          role: 'user',
          content: buildQuestionGenerationUserPrompt(category, difficulty, jobDescription),
        },
      ],
    });

    const rawText =
      message.content[0].type === 'text' ? message.content[0].text : '';

    const parsed = parseAnthropicJson<Omit<GeneratedQuestion, 'category' | 'difficulty'>>(rawText);

    const question: GeneratedQuestion = {
      ...parsed,
      category,
      difficulty,
    };

    return NextResponse.json({ question });
  } catch (err) {
    console.error('[generate-question] error:', err);
    return NextResponse.json(
      { error: 'Failed to generate question. Please try again.' },
      { status: 500 }
    );
  }
}
