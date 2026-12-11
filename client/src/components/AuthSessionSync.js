"use client";

import { useEffect } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabaseClient";
import { useAuthStore } from "@/store/useAuthStore";

export default function AuthSessionSync() {
  const loginDemo = useAuthStore((s) => s.loginDemo);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    const applySupabaseSession = (session) => {
      if (!session?.user) return;
      const u = session.user;
      const meta = u.user_metadata || {};
      const provider = u.app_metadata?.provider || "email";
      const username =
        meta.user_name ||
        meta.preferred_username ||
        meta.full_name ||
        meta.name ||
        (u.email ? u.email.split("@")[0] : "member_api");

      loginDemo({
        username,
        email: u.email || "",
        avatarUrl: meta.avatar_url || meta.picture || "",
        provider,
        providerToken: session.provider_token || "",
      });
    };

    supabase.auth.getSession().then(({ data }) => {
      if (data?.session) {
        applySupabaseSession(data.session);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        applySupabaseSession(session);
      }
    });

    return () => {
      listener?.subscription?.unsubscribe();
    };
  }, [loginDemo]);

  return null;
}
