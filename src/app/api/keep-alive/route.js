import { supabase } from "@/lib/supabase";

// Called daily by Vercel Cron so the free Supabase project never pauses
export async function GET(request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }

  const { error } = await supabase.from("contact_submissions").select("id").limit(1);

  if (error) {
    console.error("Keep-alive failed:", error.message);
    return Response.json({ ok: false }, { status: 500 });
  }
  return Response.json({ ok: true });
}
