"use client"

import { User, Calendar, Clock, AlertCircle, CheckCircle } from "lucide-react"
import { WorkflowStep } from "@/features/workflow/pages/workflow-builder-content"

interface WorkflowStepPanelProps {
  step: WorkflowStep
  users: Array<{ id: string; name: string; role: string; department: string }>
  timeline?: {
    startDate: string
    endDate: string
  }
  onUpdate: (updates: Partial<WorkflowStep>) => void
  onDelete: () => void
}

export function WorkflowStepPanel({ step, users, timeline, onUpdate, onDelete }: WorkflowStepPanelProps) {
  const getPriorityColor = (priority?: string) => {
    switch(priority) {
      case 'critical': return 'bg-red-100 text-red-800'
      case 'high': return 'bg-orange-100 text-orange-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusColor = (status?: string) => {
    switch(status) {
      case 'completed': return 'bg-green-100 text-green-800'
      case 'in-progress': return 'bg-blue-100 text-blue-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'blocked': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-4">
      {/* Step Title */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Step Title
        </label>
        <input
          type="text"
          value={step.title}
          onChange={(e) => onUpdate({ title: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          placeholder="Enter step title"
        />
      </div>

      {/* Step Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Description
        </label>
        <textarea
          value={step.description}
          onChange={(e) => onUpdate({ description: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          rows={3}
          placeholder="Describe what needs to be done"
        />
      </div>

      {/* Assignee */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Assign To
        </label>
        <select
          value={step.assignee?.id || ""}
          onChange={(e) => {
            const selectedUser = users.find(u => u.id === e.target.value)
            onUpdate({ assignee: selectedUser })
          }}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
        >
          <option value="">Select assignee</option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name} - {user.role} ({user.department})
            </option>
          ))}
        </select>
        {step.assignee && (
          <div className="mt-2 text-sm text-gray-600">
            <p>Role: {step.assignee.role}</p>
            <p>Department: {step.assignee.department}</p>
          </div>
        )}
      </div>

      {/* Time Settings */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Clock className="inline w-4 h-4 mr-1" />
            Estimated Time (hours)
          </label>
          <input
            type="number"
            min="0"
            value={step.estimatedTime || ""}
            onChange={(e) => onUpdate({ estimatedTime: parseInt(e.target.value) || 0 })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="Hours"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Calendar className="inline w-4 h-4 mr-1" />
            Due Date
          </label>
          <input
            type="date"
            value={step.dueDate || ""}
            onChange={(e) => onUpdate({ dueDate: e.target.value })}
            min={timeline?.startDate}
            max={timeline?.endDate}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Priority & Status */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Priority
          </label>
          <select
            value={step.priority || "medium"}
            onChange={(e) => onUpdate({ priority: e.target.value as any })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
          {step.priority && (
            <span className={`inline-block mt-2 px-2 py-1 text-xs rounded-full ${getPriorityColor(step.priority)}`}>
              {step.priority.toUpperCase()}
            </span>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Status
          </label>
          <select
            value={step.status || "pending"}
            onChange={(e) => onUpdate({ status: e.target.value as any })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="blocked">Blocked</option>
          </select>
          {step.status && (
            <span className={`inline-block mt-2 px-2 py-1 text-xs rounded-full ${getStatusColor(step.status)}`}>
              {step.status.toUpperCase()}
            </span>
          )}
        </div>
      </div>

      {/* Step Summary */}
      {(step.estimatedTime || step.dueDate || step.assignee) && (
        <div className="border-t pt-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Step Summary</h4>
          <div className="space-y-2 text-sm text-gray-600">
            {step.assignee && (
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>Assigned to: {step.assignee.name} ({step.assignee.role})</span>
              </div>
            )}
            {step.estimatedTime && (
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>Estimated: {step.estimatedTime} hours</span>
              </div>
            )}
            {step.dueDate && (
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>Due: {new Date(step.dueDate).toLocaleDateString()}</span>
              </div>
            )}
            {step.priority && (
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                <span>Priority: {step.priority.toUpperCase()}</span>
              </div>
            )}
            {step.status && (
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                <span>Status: {step.status.toUpperCase()}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Delete Button */}
      <button
        onClick={onDelete}
        className="w-full mt-4 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
      >
        Delete Step
      </button>
    </div>
  )
}