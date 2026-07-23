import { generateContent } from "@/lib/ai";
import { rateLimit } from "@/lib/middleware";
import { requireApiUser } from "@/lib/server-auth";
import { consumeGeneration } from "@/lib/usage";

type GenerationResponseKey =
  | "caption"
  | "description"
  | "hashtags"
  | "hook"
  | "result"
  | "script"
  | "title";

type GenerationOptions = {
  prompt: string;
  responseKey: GenerationResponseKey;
};

export function getString(value: unknown, maxLength = 2_000) {
  if (typeof value !== "string") {
    return "";
  }

  return value.trim().slice(0, maxLength);
}

export async function runGeneration(
  request: Request,
  { prompt, responseKey }: GenerationOptions,
) {
  if (!prompt.trim()) {
  return Response.json(
    { error: "A content prompt is required." },
    { status: 400 }
  );
}

if (prompt.length > 2000) {
  return Response.json(
    { error: "Prompt is too long." },
    { status: 400 }
  );
}

const blockedPatterns = [
  "<script",
  "javascript:",
  "ignore previous instructions",
  "system prompt",
];

if (
  blockedPatterns.some((pattern) =>
    prompt.toLowerCase().includes(pattern)
  )
) {
  return Response.json(
    { error: "Invalid prompt." },
    { status: 400 }
  );
}

  const auth = await requireApiUser(request);

  if ("response" in auth) {
    return auth.response;
  }

  const limit = rateLimit(`ai:${auth.user.id}`, 30, 60_000);

  if (!limit.ok) {
    return Response.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });
  }

  try {
    const usage = await consumeGeneration(auth.user.id);

    if (!usage.allowed) {
      return Response.json(
        { error: "Daily generation limit reached. Upgrade to Premium for unlimited access." },
        { status: 403 },
      );
    }

    const { text } = await generateContent({
  model: "gemini-2.5-flash",
  contents: prompt,
});

if (!text?.trim()) {
  throw new Error("AI returned an empty response.");
}

if (!text || text.trim().length === 0) {
  throw new Error("AI returned an empty response.");
}

    return Response.json({
  success: true,
  [responseKey]: text.trim(),
  remaining: usage.remaining,
});
  } catch (error) {
    console.error("AI generation failed", {
  user: auth.user.id,
  error,
});
    return Response.json({ error: "Failed to generate content." }, { status: 500 });
  }
}
