import { ProtectedLayout } from "@/components/protected-layout"

export default function FrameworksLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <ProtectedLayout>{children}</ProtectedLayout>
}