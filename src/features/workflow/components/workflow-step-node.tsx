// Update workflow-step-node.tsx to show connection indicators
"use client"
import { Circle, Square, GitBranch, CheckCircle, Flag, ArrowRight } from "lucide-react"

interface WorkflowStepNodeProps {
  step: {
    id: string
    type: string
    title: string
    description: string
    assignee?: {
      id: string
      name: string
    }
  }
  isSelected: boolean
  isConnecting: boolean
}

export function WorkflowStepNode({ step, isSelected, isConnecting }: WorkflowStepNodeProps) {
  const getIcon = () => {
    switch (step.type) {
      case "start":
        return <Circle className="w-5 h-5" />
      case "task":
        return <Square className="w-5 h-5" />
      case "decision":
        return <GitBranch className="w-5 h-5" />
      case "approval":
        return <CheckCircle className="w-5 h-5" />
      case "end":
        return <Flag className="w-5 h-5" />
    }
  }

  const getColor = () => {
    switch (step.type) {
      case "start":
        return "bg-green-100 text-green-800 border-green-300"
      case "task":
        return "bg-blue-100 text-blue-800 border-blue-300"
      case "decision":
        return "bg-purple-100 text-purple-800 border-purple-300"
      case "approval":
        return "bg-amber-100 text-amber-800 border-amber-300"
      case "end":
        return "bg-red-100 text-red-800 border-red-300"
    }
  }

  return (
    <div
      className={`w-48 p-3 rounded-lg border-2 transition-all relative group ${
        isSelected ? "border-primary shadow-lg ring-2 ring-primary/20" : "border-border"
      } ${isConnecting ? "ring-2 ring-accent ring-offset-2" : ""} ${getColor()}`}
    >
      {/* Connection button (top) */}
      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="bg-gray-800 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
          <ArrowRight className="w-3 h-3 rotate-45" />
          Connect
        </div>
      </div>

      {/* Step type badge */}
      <div className="absolute -top-2 -right-2">
        <span className="bg-white border border-gray-300 text-gray-700 text-xs px-2 py-1 rounded-full shadow-sm">
          {step.type}
        </span>
      </div>

      <div className="flex items-center gap-2 mb-2">
        {getIcon()}
        <span className="text-sm font-semibold truncate">{step.title}</span>
      </div>
      
      <p className="text-xs opacity-90 line-clamp-2 mb-2">{step.description}</p>
      
      {step.assignee && (
        <div className="mt-2 text-xs text-muted-foreground flex items-center gap-1">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span className="truncate">👤 {step.assignee.name}</span>
        </div>
      )}

      {/* Connection indicator (bottom) */}
      <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
        <div className="w-4 h-4 bg-gray-600 rounded-full border-2 border-white shadow-sm"></div>
      </div>
    </div>
  )
}