import { GoogleGenAI } from "@google/genai";
import { validateEnv } from "./env";

let ai: GoogleGenAI | null = null;

function getAI() {
  validateEnv();

  ai ??= new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY!,
  });

  return ai;
}

export async function generateContent(opts: { model: string; contents: string }) {
  const response = await getAI().models.generateContent({
    model: opts.model,
    contents: opts.contents,
  });

  const text = response.text?.trim() ?? "";

  if (!text) {
    throw new Error("The AI provider returned no text.");
  }

  return { text };
}

export { getAI as ai };
