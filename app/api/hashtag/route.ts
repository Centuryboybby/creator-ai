import { getString, runGeneration } from "@/lib/ai-api";
import { requireApiUser } from "@/lib/server-auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const content = getString(body.prompt ?? body.topic);
    const platform = getString(body.platform, 80) || "social media";

    return runGeneration(request, {
      responseKey: "hashtags",
      prompt: `You are CreatorAI Pro. Return exactly five relevant hashtags for this ${platform} content. Use a single comma-separated line and return nothing else.\n\nCreator brief:\n<content>\n${content}\n</content>`,
    });
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }
}
