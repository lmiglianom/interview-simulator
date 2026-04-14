import { NextRequest, NextResponse } from 'next/server';
import {
  anthropic,
  MODEL,
  buildAnalysisSystemPrompt,
  buildAnalysisUserPrompt,
  parseAnthropicJson,
} from '@/lib/anthropic';
import type { AnalyzeAnswerRequest, FeedbackResult } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const body: AnalyzeAnswerRequest = await req.json();
    const { question, answer } = body;

    if (!question || !answer) {
      return NextResponse.json(
        { error: 'question and answer are required' },
        { status: 400 }
      );
    }

    const message = await anthropic.messages.create({
      model: MODEL,
      max_tokens: 2048,
      system: buildAnalysisSystemPrompt(),
      messages: [
        {
          role: 'user',
          content: buildAnalysisUserPrompt(question, answer),
        },
      ],
    });

    const rawText =
      message.content[0].type === 'text' ? message.content[0].text : '';

    const feedback = parseAnthropicJson<FeedbackResult>(rawText);

    return NextResponse.json({ feedback });
  } catch (err) {
    console.error('[analyze-answer] error:', err);
    return NextResponse.json(
      { error: 'Failed to analyze answer. Please try again.' },
      { status: 500 }
    );
  }
}
