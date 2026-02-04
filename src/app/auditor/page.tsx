"use client"

import { ProtectedLayout } from "../../components/protected-layout"
import { AuditorContent } from "../../features/auditor/pages/auditor-content"

export default function AuditorPage() {
  return (
    <ProtectedLayout>
      <AuditorContent />
    </ProtectedLayout>
  )
}
