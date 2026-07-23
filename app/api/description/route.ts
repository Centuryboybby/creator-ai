import { getString, runGeneration } from "@/lib/ai-api";
import { requireApiUser } from "@/lib/server-auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const content = getString(body.prompt ?? body.topic);
    const platform = getString(body.platform, 80) || "social media";
    const tone = getString(body.tone, 80) || "professional";

    return runGeneration(request, {
      responseKey: "description",
      prompt: `You are CreatorAI Pro, an expert content strategist. Write a polished, engaging ${platform} description in a ${tone} tone. Use emojis only where they help readability and end with a short call to action. Return only the description.\n\nCreator brief:\n<content>\n${content}\n</content>`,
    });
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }
}
