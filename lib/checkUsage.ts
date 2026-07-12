import { supabase } from "@/lib/supabase";

export async function checkUsage() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      allowed: false,
      status: 401,
      message: "Please login first.",
    };
  }

  const response = await fetch("/api/usage/check", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      userId: user.id,
    }),
  });

  const result = await response.json();

  if (!result.allowed) {
    return {
      allowed: false,
      status: 403,
      message: "Daily limit reached. Upgrade to Premium.",
    };
  }

  return {
    allowed: true,
    remaining: result.remaining,
  };
}