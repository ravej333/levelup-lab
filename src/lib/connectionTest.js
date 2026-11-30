
import { supabase } from "./supabase";

export async function testSupabaseConnection() {
  const { data, error } = await supabase.auth.getSession();

  if (error) {
    console.error("Supabase connection failed:", error.message);
    return false;
  }

  console.log("Supabase client initialized successfully!");
  console.log("Current session:", data.session);

  return true;
}
