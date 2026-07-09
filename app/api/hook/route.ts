import { generateContent } from "@/lib/ai";
import { rateLimit } from "@/lib/middleware";

export async function POST(req: Request) {
  try {
    const {
        prompt,
        topic,
        tone,
        platform,
        length,
      } = await req.json();

      const userPrompt = prompt ?? topic ?? "";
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

Generate EXACTLY 5 different viral hooks.

Platform: ${platform}

Tone: ${tone}

Length: ${length}

Topic:

  ${userPrompt}

Each hook should use a different style:

1. Curiosity
2. Controversial
3. Bold Statement
4. Question
5. Storytelling

Rules:
- Keep each hook under 20 words.
- Make them scroll-stopping.
- Return ONLY the hooks.
- Number them from 1 to 5.
`,
    });

    return Response.json({ hook: response.text });
  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Failed to generate hooks." },
      { status: 500 }
    );
  }
}