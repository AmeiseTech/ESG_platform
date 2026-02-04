"use client"

import { useState } from "react"
import { X, CheckCircle, XCircle } from "lucide-react"

interface Reviewer {
  id: string
  name: string
  role: string
  status: "pending" | "approved" | "rejected"
  comment?: string
  reviewedAt?: string
}

interface Review {
  id: string
  taskId: string
  taskTitle: string
  submittedBy: string
  submittedAt: string
  framework: string
  status: "pending" | "approved" | "rejected" | "in-review"
  reviewers: Reviewer[]
  description: string
  evidence: Array<{
    id: string
    name: string
    type: string
  }>
}

interface ReviewDetailDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  review: Review
  onApprove: (reviewId: string, reviewerId: string) => void
  onReject: (reviewId: string, reviewerId: string, comment: string) => void
}

export function ReviewDetailDialog({ open, onOpenChange, review, onApprove, onReject }: ReviewDetailDialogProps) {
  const [rejectingReviewerId, setRejectingReviewerId] = useState<string | null>(null)
  const [rejectComment, setRejectComment] = useState("")

  const handleRejectSubmit = (reviewerId: string) => {
    if (rejectComment.trim()) {
      onReject(review.id, reviewerId, rejectComment)
      setRejectingReviewerId(null)
      setRejectComment("")
    }
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card border border-border rounded-lg shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-border sticky top-0 bg-card">
          <h2 className="text-lg font-semibold text-foreground">Review Details</h2>
          <button onClick={() => onOpenChange(false)} className="p-1 hover:bg-muted/20 rounded-md transition-colors">
            <X className="w-5 h-5 text-foreground" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Task Information */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-3">Task Information</h3>
            <div className="space-y-2 p-4 bg-muted/10 rounded-md">
              <div>
                <p className="text-xs text-muted-foreground">Title</p>
                <p className="text-sm font-medium text-foreground">{review.taskTitle}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Description</p>
                <p className="text-sm text-foreground">{review.description}</p>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">Framework</p>
                  <p className="text-sm font-medium text-foreground">{review.framework}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Submitted By</p>
                  <p className="text-sm font-medium text-foreground">{review.submittedBy}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Submitted At</p>
                  <p className="text-sm font-medium text-foreground">{review.submittedAt}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Evidence */}
          {review.evidence.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Evidence</h3>
              <div className="space-y-2">
                {review.evidence.map((file) => (
                  <div key={file.id} className="p-3 bg-muted/10 rounded-md flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-foreground">{file.name}</p>
                      <p className="text-xs text-muted-foreground">{file.type}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Reviewers */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-3">Reviewers</h3>
            <div className="space-y-4">
              {review.reviewers.map((reviewer) => (
                <div key={reviewer.id} className="p-4 bg-muted/10 rounded-md">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-sm font-semibold text-foreground">{reviewer.name}</p>
                      <p className="text-xs text-muted-foreground">{reviewer.role}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {reviewer.status === "approved" && <CheckCircle className="w-5 h-5 text-secondary" />}
                      {reviewer.status === "rejected" && <XCircle className="w-5 h-5 text-destructive" />}
                      <span className="text-xs font-medium text-muted-foreground">{reviewer.status}</span>
                    </div>
                  </div>

                  {reviewer.comment && (
                    <p className="text-sm text-destructive mb-3 p-2 bg-destructive/10 rounded">{reviewer.comment}</p>
                  )}

                  {reviewer.status === "pending" && (
                    <div className="space-y-2">
                      {rejectingReviewerId === reviewer.id ? (
                        <div className="space-y-2">
                          <textarea
                            value={rejectComment}
                            onChange={(e) => setRejectComment(e.target.value)}
                            placeholder="Provide rejection reason..."
                            className="w-full px-3 py-2 bg-input border border-border rounded-md text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                            rows={2}
                          />
                          <div className="flex gap-2">
                            <button
                              onClick={() => setRejectingReviewerId(null)}
                              className="flex-1 px-3 py-2 bg-muted/20 text-foreground rounded-md text-sm font-medium hover:bg-muted/40 transition-colors"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={() => handleRejectSubmit(reviewer.id)}
                              className="flex-1 px-3 py-2 bg-destructive text-destructive-foreground rounded-md text-sm font-medium hover:bg-destructive/90 transition-colors"
                            >
                              Confirm Reject
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          <button
                            onClick={() => onApprove(review.id, reviewer.id)}
                            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-secondary text-secondary-foreground rounded-md text-sm font-medium hover:bg-secondary/90 transition-colors"
                          >
                            <CheckCircle className="w-4 h-4" />
                            Approve
                          </button>
                          <button
                            onClick={() => setRejectingReviewerId(reviewer.id)}
                            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-destructive/20 text-destructive rounded-md text-sm font-medium hover:bg-destructive/30 transition-colors"
                          >
                            <XCircle className="w-4 h-4" />
                            Reject
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {reviewer.reviewedAt && (
                    <p className="text-xs text-muted-foreground">Reviewed on {reviewer.reviewedAt}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
