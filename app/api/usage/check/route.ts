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
    console.error("Unable to check usage:", error);
    return Response.json({ error: "Unable to check usage." }, { status: 500 });
  }
}
