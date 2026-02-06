import { google } from '@ai-sdk/google';
import { streamText } from 'ai';

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const result = streamText({
      // FIXED MODEL NAME
      model: google('models/gemini-pro'),
      messages,
      system: "You are a helpful academic assistant. Keep answers concise.",
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error("CHAT API ERROR:", error);
    return new Response("AI Error", { status: 500 });
  }
}