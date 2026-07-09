import { generateContent } from "@/lib/ai";
import { rateLimit } from "@/lib/middleware";

export async function POST(req: Request) {
  try {
    const {
  prompt,
  tone,
  platform,
  length,
} = await req.json();

    const ip = req.headers.get("x-forwarded-for") || "anonymous";
    const rl = rateLimit(ip, 30, 60_000);

    if (!rl.ok) {
      return Response.json({ error: "Rate limit exceeded" }, { status: 429 });
    }
    const response = await generateContent({
      model: "gemini-2.5-flash",
      contents: `
You are CreatorAI Pro.

You are one of the world's best viral content strategists.

Your responses should feel premium, creative, highly engaging, and ready to post without editing.

Never sound robotic.

Always optimize for engagement, retention, curiosity, and conversions.

Generate content that feels like it was written by a top creator with millions of followers.

Create a script for:

Platform: ${platform}
Tone: ${tone}
Length: ${length}

Topic:
${prompt}

Rules:
- Start with a powerful hook.
- Keep the script engaging.
- Make it easy to speak naturally.
- End with a strong call-to-action.
- Return ONLY the script.
`,
    });

    return Response.json({ script: response.text });
  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Failed to generate script." },
      { status: 500 }
    );
  }
}