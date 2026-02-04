"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { X } from "lucide-react"

interface Framework {
  id: string
  name: string
  description: string
  status: "active" | "inactive"
  coverage: number
  lastUpdated: string
}

interface FrameworkDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  framework: Framework | null
  onSave: (data: Omit<Framework, "id" | "lastUpdated">) => void
}

export function FrameworkDialog({ open, onOpenChange, framework, onSave }: FrameworkDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    status: "active" as const,
    coverage: 0,
  })

  useEffect(() => {
    if (framework) {
      setFormData({
        name: framework.name,
        description: framework.description,
        status: framework.status,
        coverage: framework.coverage,
      })
    } else {
      setFormData({
        name: "",
        description: "",
        status: "active",
        coverage: 0,
      })
    }
  }, [framework, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card border border-border rounded-lg shadow-lg max-w-md w-full">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">{framework ? "Edit Framework" : "Add Framework"}</h2>
          <button onClick={() => onOpenChange(false)} className="p-1 hover:bg-muted/20 rounded-md transition-colors">
            <X className="w-5 h-5 text-foreground" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Framework Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., GRI Standards"
              className="w-full px-4 py-2 bg-input border border-border rounded-md text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe the framework..."
              className="w-full px-4 py-2 bg-input border border-border rounded-md text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              rows={3}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Coverage (%)</label>
            <input
              type="number"
              min="0"
              max="100"
              value={formData.coverage}
              onChange={(e) => setFormData({ ...formData, coverage: Number.parseInt(e.target.value) })}
              className="w-full px-4 py-2 bg-input border border-border rounded-md text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Status</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as "active" | "inactive" })}
              className="w-full px-4 py-2 bg-input border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="flex-1 px-4 py-2 bg-muted/20 text-foreground rounded-md font-medium hover:bg-muted/40 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors"
            >
              {framework ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
