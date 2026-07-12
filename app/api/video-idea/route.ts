import { generateContent } from "@/lib/ai";
import { rateLimit } from "@/lib/middleware";

export async function POST(req: Request) {
  try {
    const { topic } = await req.json();

    const ip = req.headers.get("x-forwarded-for") || "anonymous";
    const rl = rateLimit(ip, 30, 60_000);

    if (!rl.ok) {
      return Response.json(
        { error: "Rate limit exceeded" },
        { status: 429 }
      );
    }

    const response = await generateContent({
      model: "gemini-2.5-flash",
      contents: `
You are one of the world's best YouTube and social media strategists.

Generate 10 HIGHLY VIRAL video ideas for the topic below.

For EACH idea, follow this exact format:

## Idea
(Write a catchy video title.)

**Why it can go viral:**
(One short sentence.)

**Hook:**
(The first sentence of the video.)

**Best Platform:**
(YouTube, Shorts, Instagram Reels, or TikTok.)

Rules:
- Generate exactly 10 ideas.
- Every idea must be unique.
- Make them highly clickable.
- Optimize for watch time and curiosity.
- Don't repeat ideas.
- Return only the ideas.

Topic:
${topic}
`,
    });

    return Response.json({
      result: response.text,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Failed to generate video ideas." },
      { status: 500 }
    );
  }
}