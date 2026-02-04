import { ProtectedLayout } from "@/components/protected-layout"
import { WorkflowBuilderContent } from "@/features/workflow/pages/workflow-builder-content"

export default function WorkflowBuilderPage() {
  return (
    <ProtectedLayout>
      <WorkflowBuilderContent />
    </ProtectedLayout>
  )
}
