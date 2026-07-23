import { getSupabaseAdmin } from "@/lib/server-auth";

export const DAILY_GENERATION_LIMIT = 5;

export type UsageStatus = {
  allowed: boolean;
  remaining: number | "Unlimited";
};

type ProfileSubscription = {
  is_premium: boolean | null;
};

type UsageRow = {
  generations: number | null;
};

function hasActivePremium(profile: ProfileSubscription | null) {
  return profile?.is_premium === true;
}

export async function getUsageStatus(userId: string): Promise<UsageStatus> {
  const supabase = getSupabaseAdmin();
  const today = new Date().toISOString().slice(0, 10);

  const [{ data: profile, error: profileError }, { data: usage, error: usageError }] =
    await Promise.all([
      supabase
        .from("profiles")
        .select("is_premium")
        .eq("id", userId)
        .maybeSingle<ProfileSubscription>(),
      supabase
        .from("ai_usage")
        .select("generations")
        .eq("user_id", userId)
        .eq("usage_date", today)
        .maybeSingle<UsageRow>(),
    ]);

  if (profileError || usageError) {
    throw profileError ?? usageError;
  }

  if (hasActivePremium(profile)) {
    return { allowed: true, remaining: "Unlimited" };
  }

  const remaining = Math.max(0, DAILY_GENERATION_LIMIT - (usage?.generations ?? 0));
  return { allowed: remaining > 0, remaining };
}

export async function consumeGeneration(userId: string): Promise<UsageStatus> {
  const { data, error } = await getSupabaseAdmin().rpc("consume_ai_generation", {
    p_daily_limit: DAILY_GENERATION_LIMIT,
    p_user_id: userId,
  });

  if (error) {
    throw error;
  }

  const result = Array.isArray(data) ? data[0] : data;

  if (!result || typeof result.allowed !== "boolean") {
    throw new Error("The usage counter returned an invalid response.");
  }

  return {
    allowed: result.allowed,
    remaining: result.is_premium ? "Unlimited" : Math.max(0, Number(result.remaining)),
  };
}
