import { requireApiUser, getSupabaseAdmin } from "@/lib/server-auth";

export async function GET(request: Request) {
  const auth = await requireApiUser(request);

  if ("response" in auth) {
    return auth.response;
  }

  const supabase = getSupabaseAdmin();

  // Check admin role
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", auth.user.id)
    .single();

  if (profile?.role !== "admin") {
    return Response.json(
      { error: "Forbidden" },
      { status: 403 }
    );
  }

  const [
    { count: users },
    { count: premium },
    { count: projects },
    { count: content },
    { data: usage },
  ] = await Promise.all([
    supabase.from("profiles").select("*", { count: "exact", head: true }),
    supabase
      .from("profiles")
      .select("*", { count: "exact", head: true })
      .eq("is_premium", true),
    supabase.from("user_projects").select("*", { count: "exact", head: true }),
    supabase.from("project_items").select("*", { count: "exact", head: true }),
    supabase.from("ai_usage").select("generations"),
  ]);

  const totalGenerations =
    usage?.reduce((sum, row) => sum + (row.generations ?? 0), 0) ?? 0;

  return Response.json({
    users: users ?? 0,
    premium: premium ?? 0,
    projects: projects ?? 0,
    content: content ?? 0,
    generations: totalGenerations,
  });
}