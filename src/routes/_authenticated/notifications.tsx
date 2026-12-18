import { createFileRoute } from "@tanstack/react-router";
import { NotificationsPage } from "@/components/CommunicationPages";
import { workspaceOptions, pageHead } from "@/lib/workspace";
import { WorkspaceError, WorkspaceNotFound, WorkspacePending } from "@/components/WorkspaceStatus";
import { AppShell } from "@/components/AppShell";

export const Route = createFileRoute("/_authenticated/notifications")({
  loader: async ({ context }) => { await context.queryClient.ensureQueryData(workspaceOptions); },
  head: () => pageHead("Notifications", "Your job alerts and recruitment updates."),
  errorComponent: WorkspaceError,
  notFoundComponent: WorkspaceNotFound,
  pendingComponent: WorkspacePending,
  component: () => (<AppShell><NotificationsPage /></AppShell>),
});
