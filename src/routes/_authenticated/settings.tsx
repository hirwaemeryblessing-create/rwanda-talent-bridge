import { createFileRoute } from "@tanstack/react-router";
import { SettingsPage } from "@/components/ProfilePages";
import { workspaceOptions, pageHead } from "@/lib/workspace";
import { WorkspaceError, WorkspaceNotFound, WorkspacePending } from "@/components/WorkspaceStatus";
import { AppShell } from "@/components/AppShell";

export const Route = createFileRoute("/_authenticated/settings")({
  loader: async ({ context }) => { await context.queryClient.ensureQueryData(workspaceOptions); },
  head: () => pageHead("Account Settings", "Manage your account security."),
  errorComponent: WorkspaceError,
  notFoundComponent: WorkspaceNotFound,
  pendingComponent: WorkspacePending,
  component: () => (<AppShell><SettingsPage /></AppShell>),
});
