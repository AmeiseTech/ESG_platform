// app/features/workflow/components/workflow-canvas.tsx
"use client"

import type React from "react"

import { useRef, useState, useEffect } from "react"
import { WorkflowStepNode } from "@/features/workflow/components/workflow-step-node"

interface WorkflowCanvasProps {
  workflow: {
    steps: Array<{
      id: string
      type: "start" | "task" | "decision" | "approval" | "end"
      title: string
      description: string
      x: number
      y: number
      config?: Record<string, unknown>
    }>
    connections: Array<{ from: string; to: string }>
  }
  selectedStep: { id: string } | null
  onSelectStep: (step: { id: string } | null) => void
  onConnectSteps: (fromId: string, toId: string) => void
  onUpdateStep: (
    stepId: string,
    updates: Partial<{
      id: string
      type: "start" | "task" | "decision" | "approval" | "end"
      title: string
      description: string
      x: number
      y: number
      config?: Record<string, unknown>
    }>,
  ) => void
  connectingFrom?: string | null
}

export function WorkflowCanvas({
  workflow,
  selectedStep,
  onSelectStep,
  onConnectSteps,
  onUpdateStep,
  connectingFrom,
}: WorkflowCanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null)
  const [draggingStep, setDraggingStep] = useState<string | null>(null)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [connectionPreview, setConnectionPreview] = useState<{x: number, y: number} | null>(null)

  const handleMouseDown = (e: React.MouseEvent, stepId: string) => {
    // Left click to start connecting if we're in connection mode
    if (connectingFrom) {
      e.preventDefault()
      return
    }

    // Regular drag for moving steps
    if (e.button === 0) {
      setDraggingStep(stepId)
      const step = workflow.steps.find((s) => s.id === stepId)
      if (step && canvasRef.current) {
        const rect = canvasRef.current.getBoundingClientRect()
        setDragOffset({
          x: e.clientX - rect.left - step.x,
          y: e.clientY - rect.top - step.y,
        })
      }
    }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (connectingFrom && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      setConnectionPreview({ x, y })
      return
    }

    if (!draggingStep || !canvasRef.current) return

    const rect = canvasRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - dragOffset.x
    const y = e.clientY - rect.top - dragOffset.y

    onUpdateStep(draggingStep, { x: Math.max(0, x), y: Math.max(0, y) })
  }

  const handleMouseUp = (e: React.MouseEvent) => {
    setDraggingStep(null)
  }

  const handleStepClick = (step: { id: string }) => {
    if (connectingFrom && connectingFrom !== step.id) {
      onConnectSteps(connectingFrom, step.id)
    } else {
      onSelectStep(step)
    }
  }

  return (
    <div
      ref={canvasRef}
      className="relative w-full h-full bg-muted/5 border border-border rounded-lg overflow-auto"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onContextMenu={(e) => e.preventDefault()}
    >
      {/* SVG for connections */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {/* Existing connections */}
        {workflow.connections.map((conn) => {
          const fromStep = workflow.steps.find((s) => s.id === conn.from)
          const toStep = workflow.steps.find((s) => s.id === conn.to)

          if (!fromStep || !toStep) return null

          return (
            <line
              key={`${conn.from}-${conn.to}`}
              x1={fromStep.x + 60}
              y1={fromStep.y + 40}
              x2={toStep.x + 60}
              y2={toStep.y}
              stroke="#3b82f6"
              strokeWidth="2"
              markerEnd="url(#arrowhead)"
            />
          )
        })}

        {/* Connection preview line */}
        {connectingFrom && connectionPreview && (
          (() => {
            const fromStep = workflow.steps.find((s) => s.id === connectingFrom)
            if (!fromStep) return null
            
            return (
              <line
                x1={fromStep.x + 60}
                y1={fromStep.y + 40}
                x2={connectionPreview.x}
                y2={connectionPreview.y}
                stroke="#f59e0b"
                strokeWidth="2"
                strokeDasharray="5,5"
                markerEnd="url(#arrowhead-preview)"
              />
            )
          })()
        )}

        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#3b82f6" />
          </marker>
          <marker id="arrowhead-preview" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#f59e0b" />
          </marker>
        </defs>
      </svg>

      {/* Steps */}
      {workflow.steps.map((step) => (
        <div
          key={step.id}
          data-step-id={step.id}
          style={{
            position: "absolute",
            left: `${step.x}px`,
            top: `${step.y}px`,
            cursor: connectingFrom ? "crosshair" : draggingStep === step.id ? "grabbing" : "grab",
          }}
          onMouseDown={(e) => handleMouseDown(e, step.id)}
          onClick={() => handleStepClick(step)}
        >
          <WorkflowStepNode
            step={step}
            isSelected={selectedStep?.id === step.id}
            isConnecting={connectingFrom === step.id}
          />
        </div>
      ))}

      {connectingFrom && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-yellow-100 border border-yellow-400 text-yellow-800 text-sm px-4 py-2 rounded-lg shadow-lg">
          <div className="flex items-center gap-2">
            <span>🔗 Click another step to create a connection</span>
          </div>
        </div>
      )}
    </div>
  )
}