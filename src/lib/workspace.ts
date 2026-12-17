import { queryOptions, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { getWorkspace } from "./workspace.functions";
export const workspaceOptions = queryOptions({ queryKey: ["workspace"], queryFn: () => getWorkspace(), staleTime: 15000 });
export function useWorkspace() { return useSuspenseQuery(workspaceOptions).data; }
export function useRefreshWorkspace() {
  const qc = useQueryClient();
  return () => { void qc.invalidateQueries({ queryKey: ["workspace"] }); void qc.invalidateQueries({ queryKey: ["unread"] }); void qc.invalidateQueries({ queryKey: ["me"] }); };
}
export function useWorkspaceRealtime(userId: string) {
  const qc = useQueryClient();
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const refresh = () => { clearTimeout(timer); timer = setTimeout(() => { void qc.invalidateQueries({ queryKey: ["workspace"] }); }, 250); };
    const channel = supabase.channel(`workspace-${userId}-${Math.random().toString(36).slice(2)}`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "messages", filter: `recipient_id=eq.${userId}` }, refresh)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "notifications", filter: `user_id=eq.${userId}` }, refresh).subscribe();
    return () => { clearTimeout(timer); void supabase.removeChannel(channel); };
  }, [qc, userId]);
}
export function pageHead(title: string, description: string) {
  return { meta: [{ title: `${title} — hiJOBS RWANDA` }, { name: "description", content: description }, { property: "og:title", content: `${title} — hiJOBS RWANDA` }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] };
}
