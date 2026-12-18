import { useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { useQueryErrorResetBoundary } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Empty } from "@/components/Kit";
export function WorkspaceError({ reset }: ErrorComponentProps) {
  const router = useRouter(); const boundary = useQueryErrorResetBoundary();
  return <Empty>Your workspace could not be loaded.<div className="mt-4"><Button onClick={() => { boundary.reset(); void router.invalidate(); reset(); }}>Try again</Button></div></Empty>;
}
export function WorkspaceNotFound() { return <Empty>This page is not available.</Empty>; }
export function WorkspacePending() { return <div className="p-8 text-center text-muted-foreground">Loading your workspace…</div>; }
