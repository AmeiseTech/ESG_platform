"use client"
import { ProtectedLayout } from "@/components/protected-layout"
import { ReportsContent } from "@/features/report/pages/reports-content"

export default function ReportsPage() {
  return (
    <ProtectedLayout>
      <ReportsContent />
    </ProtectedLayout>
  )
}
