import { createFileRoute } from "@tanstack/react-router";
import { AdminPage } from "@/components/AdminPage";
import { workspaceOptions, pageHead } from "@/lib/workspace";
import { WorkspaceError, WorkspaceNotFound, WorkspacePending } from "@/components/WorkspaceStatus";
import { AppShell } from "@/components/AppShell";
import { requireRole } from "@/lib/guards";

export const Route = createFileRoute("/_authenticated/admin")({
  beforeLoad: () => requireRole("admin"),
  loader: async ({ context }) => { await context.queryClient.ensureQueryData(workspaceOptions); },
  head: () => pageHead("Admin Console", "Review institutions, accounts and reports."),
  errorComponent: WorkspaceError,
  notFoundComponent: WorkspaceNotFound,
  pendingComponent: WorkspacePending,
  component: () => (<AppShell><AdminPage /></AppShell>),
});
