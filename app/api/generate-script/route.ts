import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { requireApiUser } from "@/lib/server-auth";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: NextRequest) {
  try {
    const { topic, platform, duration } = await req.json();

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const prompt = `
You are a professional content creator.

Write a complete viral video script.

Topic:
${topic}

Platform:
${platform}

Duration:
${duration}

Format:

🔥 Hook

📝 Main Script

📢 Call To Action

Keep it engaging and easy to speak.
`;

    const result = await model.generateContent(prompt);

    return NextResponse.json({
      script: result.response.text(),
    });
  } catch {
    return NextResponse.json(
      { error: "Generation failed" },
      { status: 500 }
    );
  }
}