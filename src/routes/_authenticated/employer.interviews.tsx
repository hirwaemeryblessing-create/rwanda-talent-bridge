import { createFileRoute } from "@tanstack/react-router";
import { InterviewsPage } from "@/components/CandidatePages";
import { workspaceOptions, pageHead } from "@/lib/workspace";
import { WorkspaceError, WorkspaceNotFound, WorkspacePending } from "@/components/WorkspaceStatus";

export const Route = createFileRoute("/_authenticated/employer/interviews")({
  loader: async ({ context }) => { await context.queryClient.ensureQueryData(workspaceOptions); },
  head: () => pageHead("Interview Management", "Schedule interviews and notify candidates."),
  errorComponent: WorkspaceError,
  notFoundComponent: WorkspaceNotFound,
  pendingComponent: WorkspacePending,
  component: () => (<InterviewsPage employer />),
});
