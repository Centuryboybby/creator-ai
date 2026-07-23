import { getString, runGeneration } from "@/lib/ai-api";
import { requireApiUser } from "@/lib/server-auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const content = getString(body.prompt ?? body.topic);
    const platform = getString(body.platform, 80) || "social media";
    const tone = getString(body.tone, 80) || "engaging";

    return runGeneration(request, {
      responseKey: "hook",
      prompt: `You are CreatorAI Pro. Generate exactly five distinct, scroll-stopping hooks for ${platform} in a ${tone} tone. Use a curiosity, contrarian, bold-statement, question, and storytelling angle in that order. Keep every hook under 20 words. Return only a numbered list.\n\nCreator brief:\n<content>\n${content}\n</content>`,
    });
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }
}
