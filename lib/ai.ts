import { GoogleGenAI } from "@google/genai";
import { validateEnv } from "./env";

validateEnv();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

async function moderateOutput(text: string) {
  // Lightweight placeholder moderation. Replace with real moderation API.
  const banned = ["sex", "bomb", "kill"];

  const lowered = text.toLowerCase();

  for (const word of banned) {
    if (lowered.includes(word)) {
      return { safe: false, reason: `Contains banned term: ${word}` };
    }
  }

  return { safe: true };
}

export async function generateContent(opts: { model: string; contents: string }) {
  const response = await ai.models.generateContent({
    model: opts.model,
    contents: opts.contents,
  });

  const text = (response as any).text || "";

  const mod = await moderateOutput(text);

  if (!mod.safe) {
    throw new Error("Content flagged by moderation: " + mod.reason);
  }

  return { text };
}

export { ai };
