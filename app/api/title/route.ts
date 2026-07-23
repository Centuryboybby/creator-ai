import { getString, runGeneration } from "@/lib/ai-api";
import { requireApiUser } from "@/lib/server-auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const content = getString(body.prompt ?? body.topic);
    const platform = getString(body.platform, 80) || "social media";
    const tone = getString(body.tone, 80) || "engaging";

    return runGeneration(request, {
      responseKey: "title",
      prompt: `You are CreatorAI Pro. Generate one clickable ${platform} title in a ${tone} tone. Keep it under 70 characters, do not use quotation marks, and return only the title.\n\nCreator brief:\n<content>\n${content}\n</content>`,
    });
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }
}
