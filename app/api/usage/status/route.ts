import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const DAILY_LIMIT = 5;

export async function POST(req: Request) {
  try {
    const { userId } = await req.json();

    const { data: profile } = await supabase
      .from("profiles")
      .select("is_premium")
      .eq("id", userId)
      .single();

    if (profile?.is_premium) {
      return NextResponse.json({
        remaining: "Unlimited",
      });
    }

    const today = new Date().toISOString().split("T")[0];

    const { data } = await supabase
      .from("ai_usage")
      .select("*")
      .eq("user_id", userId)
      .eq("usage_date", today)
      .single();

    const used = data?.generations || 0;

    return NextResponse.json({
      remaining: Math.max(0, DAILY_LIMIT - used),
    });

  } catch (err) {
    console.error(err);

    return NextResponse.json(
      { error: "Server Error" },
      { status: 500 }
    );
  }
}