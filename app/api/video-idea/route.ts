import { generateContent } from "@/lib/ai";
import { rateLimit } from "@/lib/middleware";

export async function POST(req: Request) {
  try {
    const { topic } = await req.json();

    const ip = req.headers.get("x-forwarded-for") || "anonymous";
    const rl = rateLimit(ip, 30, 60_000);

    if (!rl.ok) {
      return Response.json({ error: "Rate limit exceeded" }, { status: 429 });
    }

    const response = await generateContent({
      model: "gemini-2.5-flash",
      contents: `
You are an expert content strategist.

Generate 10 viral video ideas for this topic:

${topic}

Rules:
- Number the ideas from 1 to 10.
- Each idea should be short.
- Make them highly clickable.
- Return ONLY the ideas.
`,
    });

    return Response.json({ result: response.text });
  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Failed to generate video ideas." },
      { status: 500 }
    );
  }
}