import { authenticatedJson } from "@/lib/authenticated-fetch";

export async function checkUsage() {
  try {
    const { response, data } = await authenticatedJson<{
      allowed?: boolean;
      remaining?: number | "Unlimited";
      error?: string;
    }>("/api/usage/status");

    if (!response.ok || !data) {
      return {
        allowed: false,
        status: response.status,
        message: data?.error ?? "Unable to check your usage.",
      };
    }

    if (!data.allowed) {
      return {
        allowed: false,
        status: 403,
        message: "Daily limit reached. Upgrade to Premium.",
      };
    }

    return {
      allowed: true,
      remaining: data.remaining,
    };
  } catch {
    return {
      allowed: false,
      status: 401,
      message: "Please login first.",
    };
  }
}
