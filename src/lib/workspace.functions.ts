import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const getWorkspace = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const db = context.supabase;
    const results = await Promise.all([
      db.from("profiles").select("*").order("created_at", { ascending: false }).limit(200),
      db.from("seeker_profiles").select("*").order("updated_at", { ascending: false }).limit(200),
      db.from("institution_profiles").select("*").order("created_at", { ascending: false }).limit(200),
      db.from("jobs").select("*").order("created_at", { ascending: false }).limit(200),
      db.from("applications").select("*").order("created_at", { ascending: false }).limit(200),
      db.from("matches").select("*").order("score", { ascending: false }).limit(200),
      db.from("saved_jobs").select("*").eq("seeker_id", context.userId).order("created_at", { ascending: false }).limit(200),
      db.from("messages").select("*").order("created_at", { ascending: false }).limit(200),
      db.from("conversations").select("*").order("updated_at", { ascending: false }).limit(200),
      db.from("notifications").select("*").eq("user_id", context.userId).order("created_at", { ascending: false }).limit(200),
      db.from("interviews").select("*").order("scheduled_at").limit(200),
      db.from("categories").select("*").order("name").limit(100),
      db.from("reports").select("*").order("created_at", { ascending: false }).limit(200),
    ]);
    for (const result of results) if (result.error) throw new Error("Your workspace could not be loaded. Please try again.");
    const [profiles, seekers, institutions, jobs, applications, matches, saved, messages, conversations, notifications, interviews, categories, reports] = results;
    return { userId: context.userId, profiles: profiles?.data ?? [], seekers: seekers?.data ?? [], institutions: institutions?.data ?? [], jobs: jobs?.data ?? [], applications: applications?.data ?? [], matches: matches?.data ?? [], saved: saved?.data ?? [], messages: messages?.data ?? [], conversations: conversations?.data ?? [], notifications: notifications?.data ?? [], interviews: interviews?.data ?? [], categories: categories?.data ?? [], reports: reports?.data ?? [] };
  });
