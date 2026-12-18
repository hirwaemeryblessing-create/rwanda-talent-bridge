import { createFileRoute } from "@tanstack/react-router";
import { JobPosting } from "@/components/RecruitmentPages";
import { workspaceOptions, pageHead } from "@/lib/workspace";
import { WorkspaceError, WorkspaceNotFound, WorkspacePending } from "@/components/WorkspaceStatus";

export const Route = createFileRoute("/_authenticated/employer/post")({
  loader: async ({ context }) => { await context.queryClient.ensureQueryData(workspaceOptions); },
  head: () => pageHead("Post a Job", "Publish a vacancy and notify eligible candidates."),
  errorComponent: WorkspaceError,
  notFoundComponent: WorkspaceNotFound,
  pendingComponent: WorkspacePending,
  component: () => (<JobPosting />),
});
