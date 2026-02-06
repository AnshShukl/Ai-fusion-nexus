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

    const result = await generateObject({
      // FIXED MODEL NAME
      model: google('models/gemini-pro'), 
      schema: z.object({
        summary: z.string(),
        actionItems: z.array(z.string()),
        priority: z.enum(['High', 'Medium', 'Low']),
      }),
      prompt: `Summarize this email for a student: "${text}". Extract tasks.`,
    });

    return result.toJsonResponse();

  } catch (error) {
    console.error("SUMMARIZE API ERROR:", error);
    return Response.json({ error: "AI generation failed", details: String(error) }, { status: 500 });
  }
}