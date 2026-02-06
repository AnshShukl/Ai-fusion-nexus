import { google } from '@ai-sdk/google';
import { generateObject } from 'ai';
import { z } from 'zod';

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { text } = await req.json();

    // Check if API key is loaded
    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
      return Response.json({ error: "No API Key found. Check .env.local" }, { status: 500 });
    }

    try {
      const result = await generateObject({
        // Use a model supported by the v1beta generate API. If you have access
        // to Gemini models on a different API/version, update accordingly.
        model: google('models/text-bison-001'),
        schema: z.object({
          summary: z.string(),
          actionItems: z.array(z.string()),
          priority: z.enum(['High', 'Medium', 'Low']),
        }),
        prompt: `Summarize this email for a student: "${text}". Extract tasks.`,
      });

      return result.toJsonResponse();
    } catch (err) {
      // If the AI provider/model isn't available for this key/account,
      // fall back to a simple heuristic summarizer so the UI remains useful.
      console.warn('AI model call failed, falling back to heuristic summarizer.', err);

      const fallback = simpleSummarize(text);
      return Response.json(fallback);
    }

  } catch (error) {
    console.error("SUMMARIZE API ERROR:", error);
    return Response.json({ error: "AI generation failed", details: String(error) }, { status: 500 });
  }
}

function simpleSummarize(text: string) {
  // Very small heuristic: first 2 sentences as summary, then extract lines
  // that look like tasks (contain 'please', 'due', or start with a verb).
  const sentences = text
    .replace(/\n/g, ' ')
    .split(/(?<=[.?!])\s+/)
    .map(s => s.trim())
    .filter(Boolean);

  const summary = sentences.slice(0, 2).join(' ');

  const actionItems: string[] = [];
  // split by lines to find explicit bullets/imperatives
  for (const line of text.split(/\n|\r/).map(l => l.trim())) {
    if (!line) continue;
    const lowered = line.toLowerCase();
    if (/(please|due|deadline|submit|attend|meet|reply|complete|send)\b/.test(lowered)) {
      actionItems.push(line.replace(/^[-*\s]+/, ''));
    } else if (/^\b([A-Za-z]+)\b/.test(line) && /^[A-Z]/.test(line)) {
      // starts with capitalized word — possible sentence; treat short lines as items
      if (line.length < 80 && /\b(by|on|until|due)\b/.test(lowered)) {
        actionItems.push(line);
      }
    }
  }

  return {
    summary: summary || text.slice(0, 200),
    actionItems,
    priority: actionItems.length > 0 ? 'High' : 'Low',
  };
}