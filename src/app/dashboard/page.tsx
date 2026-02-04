import { ProtectedLayout } from "@/components/protected-layout"
import { RoleBasedDashboard } from "@/components/RoleBasedDashboard"

export default function DashboardPage() {
  return (
    <ProtectedLayout>
      <RoleBasedDashboard />
    </ProtectedLayout>
  )
}
