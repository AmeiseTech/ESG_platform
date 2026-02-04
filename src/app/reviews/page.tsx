import { ProtectedLayout } from "@/components/protected-layout"
import { ReviewsContent } from "@/features/review/pages/reviews-content"

export default function ReviewsPage() {
  return (
    <ProtectedLayout>
      <ReviewsContent />
    </ProtectedLayout>
  )
}
