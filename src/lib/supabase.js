import "server-only";
import { createClient } from "@supabase/supabase-js";

// Server-side client; the secret key bypasses RLS, so never import this in client components
export const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SECRET_KEY,
  { auth: { persistSession: false, autoRefreshToken: false } }
);
