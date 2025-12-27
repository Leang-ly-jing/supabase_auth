"use server";

import { createClient } from "@/lib/supabase/server";

export async function loginWithGoogle(redirectTo: string) {
  const supabase = await createClient();
  const redirectUrl=`http://localhost:3000/auth/callback?next=${redirectTo}`; 

  const {data, error} = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: redirectUrl,
    },
  });
  if (error) {
        throw error
    }
    return {url: data.url};
}

export async function logout() {
  const supabase = await createClient();
  const {error} = await supabase.auth.signOut();
  if (error) {
    throw error;
  }
}
