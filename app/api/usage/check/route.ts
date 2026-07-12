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
        allowed: true,
        remaining: "Unlimited",
      });
    }

    const today = new Date().toISOString().split("T")[0];

    let { data } = await supabase
      .from("ai_usage")
      .select("*")
      .eq("user_id", userId)
      .eq("usage_date", today)
      .single();

    if (!data) {
      const { data: inserted } = await supabase
        .from("ai_usage")
        .insert({
          user_id: userId,
          generations: 1,
        })
        .select()
        .single();

      return NextResponse.json({
        allowed: true,
        remaining: DAILY_LIMIT - 1,
      });
    }

    if (data.generations >= DAILY_LIMIT) {
      return NextResponse.json({
        allowed: false,
        remaining: 0,
      });
    }

    await supabase
      .from("ai_usage")
      .update({
        generations: data.generations + 1,
      })
      .eq("id", data.id);

    return NextResponse.json({
      allowed: true,
      remaining: DAILY_LIMIT - data.generations - 1,
    });

  } catch (err) {
    console.error(err);

    return NextResponse.json(
      { error: "Server Error" },
      { status: 500 }
    );
  }
}