import { requireApiUser } from "@/lib/server-auth";
import { getUsageStatus } from "@/lib/usage";

export async function POST(request: Request) {
  const auth = await requireApiUser(request);

  if ("response" in auth) {
    return auth.response;
  }

  try {
    return Response.json(await getUsageStatus(auth.user.id));
  } catch (error) {
    console.error("USAGE ERROR:", JSON.stringify(error, null, 2));
    return Response.json({ error: "Unable to load usage status." }, { status: 500 });
  }
}
