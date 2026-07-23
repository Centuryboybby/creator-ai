import { getString, runGeneration } from "@/lib/ai-api";
import { requireApiUser } from "@/lib/server-auth";

export async function POST(request: Request) {
  try {
    
    const body = await request.json();
    const topic = getString(body.topic ?? body.prompt);

    return runGeneration(request, {
      responseKey: "result",
      prompt: `You are CreatorAI Pro, an expert YouTube and social media strategist. Generate exactly ten distinct, high-potential video ideas for the creator brief below. For each idea, include a clickable title, one-sentence viral rationale, opening hook, and best platform. Optimize for watch time and curiosity. Return only the ideas.\n\nCreator brief:\n<content>\n${topic}\n</content>`,
    });
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }
}
