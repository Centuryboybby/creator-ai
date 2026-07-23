import { getString, runGeneration } from "@/lib/ai-api";
import { requireApiUser } from "@/lib/server-auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const content = getString(body.prompt ?? body.topic);
    const platform = getString(body.platform, 80) || "Instagram";
    const tone = getString(body.tone, 80) || "engaging";

    return runGeneration(request, {
      responseKey: "caption",
      prompt: `You are CreatorAI Pro, an expert social media strategist. Write one polished, ready-to-post caption for ${platform} in a ${tone} tone. Optimize for engagement and end with a concise call to action. Include exactly five relevant hashtags. Return only the caption.\n\nCreator brief:\n<content>\n${content}\n</content>`,
    });
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }
}
