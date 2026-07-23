import { supabase } from "@/lib/supabase";

export async function authenticatedJson<T>(
  url: string,
  body?: unknown,
): Promise<{ response: Response; data: T | null }> {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
  window.location.href = "/login";
  throw new Error("Authentication required.");
}

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${session.access_token}`,
      ...(body === undefined ? {} : { "Content-Type": "application/json" }),
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });

  const data = (await response.json().catch(() => null)) as T | null;

  if (response.status === 401) {
  await supabase.auth.signOut();
  window.location.href = "/login";
}

  return { response, data };
}
