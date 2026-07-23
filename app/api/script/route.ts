import { getString, runGeneration } from "@/lib/ai-api";
import { requireApiUser } from "@/lib/server-auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const topic = getString(body.topic ?? body.prompt);
    const platform = getString(body.platform, 80) || "YouTube";
    const tone = getString(body.tone, 80) || "engaging";

    return runGeneration(request, {
      responseKey: "script",
      prompt: `You are CreatorAI Pro, an expert video scriptwriter. Write a concise, production-ready ${platform} script in a ${tone} tone. Include a strong opening hook, clear beat-by-beat structure, and a natural call to action. Return only the script.\n\nCreator brief:\n<content>\n${topic}\n</content>`,
    });
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }
}
