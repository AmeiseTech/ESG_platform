"use client"

import { CheckCircle, XCircle, Clock, Eye } from "lucide-react"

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

interface ReviewCardProps {
  review: Review
  onViewDetails: (review: Review) => void
  onApprove: (reviewId: string, reviewerId: string) => void
  onReject: (reviewId: string, reviewerId: string, comment: string) => void
}

export function ReviewCard({ review, onViewDetails, onApprove, onReject }: ReviewCardProps) {
  const getStatusIcon = () => {
    switch (review.status) {
      case "approved":
        return <CheckCircle className="w-5 h-5 text-secondary" />
      case "rejected":
        return <XCircle className="w-5 h-5 text-destructive" />
      case "in-review":
        return <Clock className="w-5 h-5 text-primary" />
      default:
        return <Clock className="w-5 h-5 text-muted-foreground" />
    }
  }

  const getStatusColor = () => {
    switch (review.status) {
      case "approved":
        return "bg-secondary/20 text-secondary"
      case "rejected":
        return "bg-destructive/20 text-destructive"
      case "in-review":
        return "bg-primary/20 text-primary"
      default:
        return "bg-muted/20 text-muted-foreground"
    }
  }

  const approvedCount = review.reviewers.filter((r) => r.status === "approved").length
  const totalReviewers = review.reviewers.length

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            {getStatusIcon()}
            <h3 className="text-lg font-semibold text-foreground">{review.taskTitle}</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-3">{review.description}</p>

          <div className="flex flex-wrap gap-2 mb-4">
            <span className="text-xs px-2 py-1 bg-muted/20 text-muted-foreground rounded">{review.framework}</span>
            <span className={`text-xs px-2 py-1 rounded ${getStatusColor()}`}>{review.status}</span>
            <span className="text-xs px-2 py-1 bg-muted/20 text-muted-foreground rounded">
              {approvedCount}/{totalReviewers} approved
            </span>
          </div>
        </div>

        <button
          onClick={() => onViewDetails(review)}
          className="p-2 hover:bg-muted/20 rounded-md transition-colors"
          title="View details"
        >
          <Eye className="w-5 h-5 text-foreground" />
        </button>
      </div>

      {/* Review Details */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4 pb-4 border-b border-border/50">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Submitted By</p>
          <p className="text-sm font-medium text-foreground">{review.submittedBy}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Submitted At</p>
          <p className="text-sm font-medium text-foreground">{review.submittedAt}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Reviewers</p>
          <p className="text-sm font-medium text-foreground">{totalReviewers} assigned</p>
        </div>
      </div>

      {/* Reviewers Status */}
      <div className="space-y-2">
        {review.reviewers.map((reviewer) => (
          <div key={reviewer.id} className="flex items-center justify-between p-3 bg-muted/10 rounded-md">
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">{reviewer.name}</p>
              <p className="text-xs text-muted-foreground">{reviewer.role}</p>
              {reviewer.comment && <p className="text-xs text-destructive mt-1">{reviewer.comment}</p>}
            </div>
            <div className="flex items-center gap-2">
              {reviewer.status === "approved" && <CheckCircle className="w-5 h-5 text-secondary" />}
              {reviewer.status === "rejected" && <XCircle className="w-5 h-5 text-destructive" />}
              {reviewer.status === "pending" && <Clock className="w-5 h-5 text-muted-foreground" />}
              <span className="text-xs text-muted-foreground">{reviewer.reviewedAt || "Pending"}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
