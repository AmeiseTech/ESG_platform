"use client"

import { useState } from "react"
import { Search, MessageSquare } from "lucide-react"
import { ReviewCard } from "../components/review-card"
import { ReviewDetailDialog } from "../components/review-detail-dialog"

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

const initialReviews: Review[] = [
  {
    id: "r1",
    taskId: "1",
    taskTitle: "GRI 305-1 Energy Consumption Report",
    submittedBy: "John Smith",
    submittedAt: "2025-10-15",
    framework: "GRI Standards",
    status: "in-review",
    description: "Energy consumption data for Q3 2025 across all facilities",
    evidence: [{ id: "e1", name: "Energy_Report_Q3.pdf", type: "PDF" }],
    reviewers: [
      { id: "rev1", name: "Sarah Johnson", role: "ESG Manager", status: "approved", reviewedAt: "2025-10-16" },
      { id: "rev2", name: "Mike Chen", role: "Compliance Officer", status: "pending" },
    ],
  },
  {
    id: "r2",
    taskId: "2",
    taskTitle: "SASB Water Usage Metrics",
    submittedBy: "Sarah Johnson",
    submittedAt: "2025-10-18",
    framework: "SASB Standards",
    status: "pending",
    description: "Water usage metrics across all operations",
    evidence: [],
    reviewers: [
      { id: "rev3", name: "Emma Davis", role: "Sustainability Lead", status: "pending" },
      { id: "rev4", name: "John Smith", role: "ESG Manager", status: "pending" },
    ],
  },
  {
    id: "r3",
    taskId: "3",
    taskTitle: "TCFD Climate Risk Assessment",
    submittedBy: "Mike Chen",
    submittedAt: "2025-10-10",
    framework: "TCFD Framework",
    status: "approved",
    description: "Comprehensive climate risk assessment",
    evidence: [],
    reviewers: [
      { id: "rev5", name: "Sarah Johnson", role: "ESG Manager", status: "approved", reviewedAt: "2025-10-12" },
      { id: "rev6", name: "Emma Davis", role: "Sustainability Lead", status: "approved", reviewedAt: "2025-10-13" },
    ],
  },
  {
    id: "r4",
    taskId: "4",
    taskTitle: "Emissions Verification",
    submittedBy: "Emma Davis",
    submittedAt: "2025-10-14",
    framework: "GRI Standards",
    status: "rejected",
    description: "Third-party verification of emissions calculations",
    evidence: [],
    reviewers: [
      {
        id: "rev7",
        name: "Mike Chen",
        role: "Compliance Officer",
        status: "rejected",
        comment: "Missing supporting documentation for Scope 3 emissions",
        reviewedAt: "2025-10-15",
      },
    ],
  },
]

export function ReviewsContent() {
  const [reviews, setReviews] = useState<Review[]>(initialReviews)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [selectedReview, setSelectedReview] = useState<Review | null>(null)
  const [detailDialogOpen, setDetailDialogOpen] = useState(false)

  const filteredReviews = reviews.filter((review) => {
    const matchesSearch =
      review.taskTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.submittedBy.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || review.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const handleViewDetails = (review: Review) => {
    setSelectedReview(review)
    setDetailDialogOpen(true)
  }

  const handleApprove = (reviewId: string, reviewerId: string) => {
    setReviews(
      reviews.map((r) =>
        r.id === reviewId
          ? {
              ...r,
              reviewers: r.reviewers.map((rev) =>
                rev.id === reviewerId
                  ? { ...rev, status: "approved" as const, reviewedAt: new Date().toISOString().split("T")[0] }
                  : rev,
              ),
              status: r.reviewers.every((rev) => rev.id === reviewerId || rev.status === "approved")
                ? ("approved" as const)
                : r.status,
            }
          : r,
      ),
    )
  }

  const handleReject = (reviewId: string, reviewerId: string, comment: string) => {
    setReviews(
      reviews.map((r) =>
        r.id === reviewId
          ? {
              ...r,
              reviewers: r.reviewers.map((rev) =>
                rev.id === reviewerId
                  ? {
                      ...rev,
                      status: "rejected" as const,
                      comment,
                      reviewedAt: new Date().toISOString().split("T")[0],
                    }
                  : rev,
              ),
              status: "rejected" as const,
            }
          : r,
      ),
    )
  }

  const stats = {
    pending: reviews.filter((r) => r.status === "pending").length,
    inReview: reviews.filter((r) => r.status === "in-review").length,
    approved: reviews.filter((r) => r.status === "approved").length,
    rejected: reviews.filter((r) => r.status === "rejected").length,
  }

  return (
    <div className="p-8 space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Reviews & Approvals</h2>
        <p className="text-muted-foreground">Manage task reviews and approval workflows</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-sm text-muted-foreground mb-1">Pending</p>
          <p className="text-2xl font-bold text-accent">{stats.pending}</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-sm text-muted-foreground mb-1">In Review</p>
          <p className="text-2xl font-bold text-primary">{stats.inReview}</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-sm text-muted-foreground mb-1">Approved</p>
          <p className="text-2xl font-bold text-secondary">{stats.approved}</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-sm text-muted-foreground mb-1">Rejected</p>
          <p className="text-2xl font-bold text-destructive">{stats.rejected}</p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search reviews..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-input border border-border rounded-md text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-3 py-2 bg-input border border-border rounded-md text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="in-review">In Review</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.map((review) => (
          <ReviewCard
            key={review.id}
            review={review}
            onViewDetails={handleViewDetails}
            onApprove={handleApprove}
            onReject={handleReject}
          />
        ))}
      </div>

      {filteredReviews.length === 0 && (
        <div className="text-center py-12">
          <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No reviews found</p>
        </div>
      )}

      {/* Review Detail Dialog */}
      {selectedReview && (
        <ReviewDetailDialog
          open={detailDialogOpen}
          onOpenChange={setDetailDialogOpen}
          review={selectedReview}
          onApprove={handleApprove}
          onReject={handleReject}
        />
      )}
    </div>
  )
}
