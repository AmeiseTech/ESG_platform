"use client"

import { useState } from "react"
import { Plus, Search, Edit2, Trash2, CheckCircle, AlertCircle } from "lucide-react"
import { FrameworkDialog } from "./framework-dialog"

interface Framework {
  id: string
  name: string
  description: string
  status: "active" | "inactive"
  coverage: number
  lastUpdated: string
}

const initialFrameworks: Framework[] = [
  {
    id: "1",
    name: "GRI Standards",
    description: "Global Reporting Initiative - Comprehensive sustainability reporting",
    status: "active",
    coverage: 92,
    lastUpdated: "2025-10-15",
  },
  {
    id: "2",
    name: "SASB Standards",
    description: "Sustainability Accounting Standards Board - Industry-specific metrics",
    status: "active",
    coverage: 85,
    lastUpdated: "2025-10-10",
  },
  {
    id: "3",
    name: "TCFD Framework",
    description: "Task Force on Climate-related Financial Disclosures",
    status: "active",
    coverage: 78,
    lastUpdated: "2025-10-08",
  },
  {
    id: "4",
    name: "ISO 14001",
    description: "Environmental Management System Standard",
    status: "inactive",
    coverage: 65,
    lastUpdated: "2025-09-20",
  },
  {
    id: "5",
    name: "UN SDGs",
    description: "United Nations Sustainable Development Goals",
    status: "active",
    coverage: 88,
    lastUpdated: "2025-10-12",
  },
]

export function FrameworksContent() {
  const [frameworks, setFrameworks] = useState<Framework[]>(initialFrameworks)
  const [searchTerm, setSearchTerm] = useState("")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingFramework, setEditingFramework] = useState<Framework | null>(null)

  const filteredFrameworks = frameworks.filter(
    (f) =>
      f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.description.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAddFramework = (data: Omit<Framework, "id" | "lastUpdated">) => {
    const newFramework: Framework = {
      ...data,
      id: Date.now().toString(),
      lastUpdated: new Date().toISOString().split("T")[0],
    }
    setFrameworks([...frameworks, newFramework])
    setDialogOpen(false)
  }

  const handleUpdateFramework = (data: Omit<Framework, "id" | "lastUpdated">) => {
    if (editingFramework) {
      setFrameworks(
        frameworks.map((f) =>
          f.id === editingFramework.id
            ? {
                ...f,
                ...data,
                lastUpdated: new Date().toISOString().split("T")[0],
              }
            : f,
        ),
      )
      setEditingFramework(null)
      setDialogOpen(false)
    }
  }

  const handleDeleteFramework = (id: string) => {
    setFrameworks(frameworks.filter((f) => f.id !== id))
  }

  const handleEditFramework = (framework: Framework) => {
    setEditingFramework(framework)
    setDialogOpen(true)
  }

  const handleCloseDialog = () => {
    setDialogOpen(false)
    setEditingFramework(null)
  }

  return (
    <div className="p-8 space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">ESG Frameworks</h2>
        <p className="text-muted-foreground">Manage and track compliance with ESG reporting frameworks</p>
      </div>

      {/* Search and Add Button */}
      <div className="flex gap-4 items-center">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search frameworks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-input border border-border rounded-md text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <button
          onClick={() => {
            setEditingFramework(null)
            setDialogOpen(true)
          }}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Framework
        </button>
      </div>

      {/* Frameworks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFrameworks.map((framework) => (
          <div
            key={framework.id}
            className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-lg font-semibold text-foreground">{framework.name}</h3>
                  {framework.status === "active" ? (
                    <CheckCircle className="w-5 h-5 text-secondary" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-muted-foreground" />
                  )}
                </div>
                <p className="text-sm text-muted-foreground mb-4">{framework.description}</p>
              </div>
            </div>

            {/* Coverage Bar */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-muted-foreground">Coverage</span>
                <span className="text-sm font-semibold text-foreground">{framework.coverage}%</span>
              </div>
              <div className="w-full bg-muted/20 rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all"
                  style={{ width: `${framework.coverage}%` }}
                />
              </div>
            </div>

            {/* Status and Date */}
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-border/50">
              <span
                className={`text-xs px-2 py-1 rounded ${
                  framework.status === "active" ? "bg-secondary/20 text-secondary" : "bg-muted/20 text-muted-foreground"
                }`}
              >
                {framework.status}
              </span>
              <span className="text-xs text-muted-foreground">Updated: {framework.lastUpdated}</span>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <button
                onClick={() => handleEditFramework(framework)}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-muted/20 text-foreground rounded-md hover:bg-muted/40 transition-colors text-sm font-medium"
              >
                <Edit2 className="w-4 h-4" />
                Edit
              </button>
              <button
                onClick={() => handleDeleteFramework(framework.id)}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-destructive/10 text-destructive rounded-md hover:bg-destructive/20 transition-colors text-sm font-medium"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredFrameworks.length === 0 && (
        <div className="text-center py-12">
          <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No frameworks found</p>
        </div>
      )}

      {/* Framework Dialog */}
      <FrameworkDialog
        open={dialogOpen}
        onOpenChange={handleCloseDialog}
        framework={editingFramework}
        onSave={editingFramework ? handleUpdateFramework : handleAddFramework}
      />
    </div>
  )
}
