import { ProtectedLayout } from "@/components/protected-layout"
import { TasksContent } from "@/features/tasks/pages/tasks-content"

export default function TasksPage() {
  return (
    <ProtectedLayout>
      <TasksContent />
    </ProtectedLayout>
  )
}
