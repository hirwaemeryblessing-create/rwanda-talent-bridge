import { createFileRoute } from "@tanstack/react-router";
import { MessagesPage } from "@/components/CommunicationPages";
import { workspaceOptions, pageHead } from "@/lib/workspace";
import { WorkspaceError, WorkspaceNotFound, WorkspacePending } from "@/components/WorkspaceStatus";
import { AppShell } from "@/components/AppShell";

export const Route = createFileRoute("/_authenticated/messages")({
  validateSearch: (s: Record<string, unknown>): { c?: string } => typeof s["c"] === "string" ? { c: s["c"] } : {},
  loader: async ({ context }) => { await context.queryClient.ensureQueryData(workspaceOptions); },
  head: () => pageHead("My Messages", "Communicate with candidates and institutions."),
  errorComponent: WorkspaceError,
  notFoundComponent: WorkspaceNotFound,
  pendingComponent: WorkspacePending,
  component: () => (<AppShell><MessagesPage {...(Route.useSearch().c ? { conversationId: Route.useSearch().c! } : {})} /></AppShell>),
});
