import { google } from '@ai-sdk/google';
import { streamText } from 'ai';

export const maxDuration = 30;

export async function POST(req: Request) {
  console.log('[CHAT API] POST request received');
  
  try {
    const body = await req.json();
    console.log('[CHAT API] Request body:', { messagesCount: body.messages?.length });
    
    const { messages } = body;

    if (!messages || !Array.isArray(messages)) {
      console.error('[CHAT API] Invalid messages format');
      return Response.json(
        { error: 'Messages array is required' },
        { status: 400 }
      );
    }

    console.log('[CHAT API] Attempting gemini-2.0-flash');

    try {
      const result = streamText({
        model: google('models/gemini-2.0-flash'),
        messages,
        system: "You are a helpful academic assistant. Keep answers concise and practical.",
      });

      console.log('[CHAT API] Stream created successfully');
      return result.toTextStreamResponse();
        } catch (err) {
      console.error('[CHAT API] gemini-2.0-flash failed:', err);
      console.log('[CHAT API] Attempting gemini-1.5-flash');

      try {
        // Attempt a different model as fallback
        const result = streamText({
          model: google('models/gemini-1.5-flash'),
          messages,
          system: "You are a helpful academic assistant. Keep answers concise.",
        });
        console.log('[CHAT API] Fallback stream created successfully');
        return result.toTextStreamResponse();
            } catch (err2) {
        console.error('[CHAT API] Fallback model also failed:', err2);
        console.log('[CHAT API] Using heuristic response');

        // Last resort: generate a text response and wrap it in proper stream format
        const lastUser = Array.isArray(messages)
          ? [...messages].reverse().find(m => m.role === 'user')
          : null;
        const userText = typeof lastUser?.content === 'string' ? lastUser.content : '';
        const fallbackText = generateFallbackReply(userText);

        console.log('[CHAT API] Fallback text generated:', { length: fallbackText.length });

        // Create a simple Server-Sent Events stream that useChat can parse
        const encoder = new TextEncoder();
        const stream = new ReadableStream({
          start(controller) {
            try {
              const escapedText = fallbackText
                .replace(/\\/g, '\\\\')
                .replace(/"/g, '\\"')
                .replace(/\n/g, '\\n');
              
              const eventData = `data: {"type":"content-block-delta","delta":{"type":"text_delta","text":"${escapedText}"}}\n\n`;
              console.log('[CHAT API] Sending event data, length:', eventData.length);
              
              controller.enqueue(encoder.encode(eventData));
              controller.close();
            } catch (e) {
              console.error('[CHAT API] Error in stream controller:', e);
              controller.close();
            }
          },
        });

        return new Response(stream, {
          headers: {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache',
            'Connection': 'keep-alive',
          },
        });
      }
    }
  } catch (error) {
    console.error("[CHAT API] Top-level error:", error);
    return Response.json(
      { error: 'Chat service unavailable: ' + String(error) },
      { status: 500 }
    );
  }
}

function generateFallbackReply(userText: string) {
  if (!userText) return "Hi — I couldn't reach the AI service. Try again later.";

  const lower = userText.toLowerCase();
  if (lower.includes('study plan') || lower.includes('schedule')) {
    return `Quick study plan:\n\n1) Break the topic into 3 subtopics.\n2) Allocate 25-30 minute focused blocks per subtopic.\n3) After each block, do 5–10 minutes of active recall.\n4) Review and test yourself at the end of the day.`;
  }

  if (lower.includes('explain') || lower.includes('what is') || lower.includes('define')) {
    return `Here's a brief explanation based on your question:\n\n${userText}\n\n(Full AI explanation unavailable — retry later for a detailed answer.)`;
  }

  // Generic echo fallback
  return `I'm offline — here's a quick helpful hint based on your message:\n\n${userText.slice(0, 400)}`;
}