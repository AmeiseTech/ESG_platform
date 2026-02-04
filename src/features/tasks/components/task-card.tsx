"use client"

import type React from "react"

import { useState } from "react"
import { Edit2, Trash2, Upload, X, Calendar, User, AlertCircle, CheckCircle, Clock } from "lucide-react"

interface Task {
  id: string
  title: string
  description: string
  framework: string
  assignee: string
  dueDate: string
  status: "pending" | "in-progress" | "completed" | "overdue"
  priority: "low" | "medium" | "high"
  evidence: Array<{
    id: string
    name: string
    type: string
    uploadedAt: string
    size: string
  }>
}

interface TaskCardProps {
  task: Task
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
  onAddEvidence: (taskId: string, file: File) => void
  onRemoveEvidence: (taskId: string, evidenceId: string) => void
}

export function TaskCard({ task, onEdit, onDelete, onAddEvidence, onRemoveEvidence }: TaskCardProps) {
  const [showEvidenceUpload, setShowEvidenceUpload] = useState(false)

  const getStatusIcon = () => {
    switch (task.status) {
      case "completed":
        return <CheckCircle className="w-5 h-5 text-secondary" />
      case "overdue":
        return <AlertCircle className="w-5 h-5 text-destructive" />
      case "in-progress":
        return <Clock className="w-5 h-5 text-primary" />
      default:
        return <Clock className="w-5 h-5 text-muted-foreground" />
    }
  }

  const getStatusColor = () => {
    switch (task.status) {
      case "completed":
        return "bg-secondary/20 text-secondary"
      case "overdue":
        return "bg-destructive/20 text-destructive"
      case "in-progress":
        return "bg-primary/20 text-primary"
      default:
        return "bg-muted/20 text-muted-foreground"
    }
  }

  const getPriorityColor = () => {
    switch (task.priority) {
      case "high":
        return "bg-destructive/20 text-destructive"
      case "medium":
        return "bg-accent/20 text-accent"
      default:
        return "bg-muted/20 text-muted-foreground"
    }
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onAddEvidence(task.id, file)
      setShowEvidenceUpload(false)
    }
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            {getStatusIcon()}
            <h3 className="text-lg font-semibold text-foreground">{task.title}</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-3">{task.description}</p>

          <div className="flex flex-wrap gap-2 mb-4">
            <span className="text-xs px-2 py-1 bg-muted/20 text-muted-foreground rounded">{task.framework}</span>
            <span className={`text-xs px-2 py-1 rounded ${getStatusColor()}`}>{task.status}</span>
            <span className={`text-xs px-2 py-1 rounded ${getPriorityColor()}`}>{task.priority}</span>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onEdit(task)}
            className="p-2 hover:bg-muted/20 rounded-md transition-colors"
            title="Edit task"
          >
            <Edit2 className="w-5 h-5 text-foreground" />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-2 hover:bg-destructive/10 rounded-md transition-colors"
            title="Delete task"
          >
            <Trash2 className="w-5 h-5 text-destructive" />
          </button>
        </div>
      </div>

      {/* Task Details */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 pb-4 border-b border-border/50">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Assignee</p>
          <p className="text-sm font-medium text-foreground flex items-center gap-2">
            <User className="w-4 h-4" />
            {task.assignee}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Due Date</p>
          <p className="text-sm font-medium text-foreground flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            {task.dueDate}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Evidence Files</p>
          <p className="text-sm font-medium text-foreground">{task.evidence.length} file(s)</p>
        </div>
      </div>

      {/* Evidence Section */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-semibold text-foreground">Evidence</h4>
          <button
            onClick={() => setShowEvidenceUpload(!showEvidenceUpload)}
            className="flex items-center gap-1 px-2 py-1 text-xs bg-primary/20 text-primary rounded hover:bg-primary/30 transition-colors"
          >
            <Upload className="w-4 h-4" />
            Upload
          </button>
        </div>

        {showEvidenceUpload && (
          <div className="mb-3 p-3 bg-muted/10 border border-dashed border-border rounded-md">
            <input
              type="file"
              onChange={handleFileUpload}
              className="w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
            />
          </div>
        )}

        {task.evidence.length > 0 ? (
          <div className="space-y-2">
            {task.evidence.map((file) => (
              <div key={file.id} className="flex items-center justify-between p-2 bg-muted/10 rounded-md">
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{file.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {file.type} • {file.size} • {file.uploadedAt}
                  </p>
                </div>
                <button
                  onClick={() => onRemoveEvidence(task.id, file.id)}
                  className="p-1 hover:bg-destructive/10 rounded transition-colors"
                >
                  <X className="w-4 h-4 text-destructive" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No evidence uploaded yet</p>
        )}
      </div>
    </div>
  )
}
