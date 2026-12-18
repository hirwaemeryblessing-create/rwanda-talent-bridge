import { createFileRoute } from "@tanstack/react-router";
import { EmployerOverview } from "@/components/RecruitmentPages";
import { workspaceOptions, pageHead } from "@/lib/workspace";
import { WorkspaceError, WorkspaceNotFound, WorkspacePending } from "@/components/WorkspaceStatus";

export const Route = createFileRoute("/_authenticated/employer/")({
  loader: async ({ context }) => { await context.queryClient.ensureQueryData(workspaceOptions); },
  head: () => pageHead("Recruitment Analytics", "Monitor your vacancies and applications."),
  errorComponent: WorkspaceError,
  notFoundComponent: WorkspaceNotFound,
  pendingComponent: WorkspacePending,
  component: () => (<EmployerOverview />),
});
