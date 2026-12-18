import { createFileRoute } from "@tanstack/react-router";
import { SeekerApplications } from "@/components/RecruitmentPages";
import { workspaceOptions, pageHead } from "@/lib/workspace";
import { WorkspaceError, WorkspaceNotFound, WorkspacePending } from "@/components/WorkspaceStatus";

export const Route = createFileRoute("/_authenticated/seeker/applications")({
  loader: async ({ context }) => { await context.queryClient.ensureQueryData(workspaceOptions); },
  head: () => pageHead("Job Applications", "Track your applications and recruitment progress."),
  errorComponent: WorkspaceError,
  notFoundComponent: WorkspaceNotFound,
  pendingComponent: WorkspacePending,
  component: () => (<SeekerApplications />),
});
