// app/features/workflow/pages/workflow-builder-content.tsx
"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Plus, Save, X, ChevronLeft, Calendar, Clock, User, AlertCircle, CheckCircle, CalendarDays, Link, MousePointer } from "lucide-react"
import { WorkflowCanvas } from "@/features/workflow/components/workflow-canvas"
import { WorkflowStepPanel } from "@/features/workflow/components/workflow-step-panel"
import { ConnectionHelper } from "@/features/workflow/components/connection-helper"

/* ================= TYPES ================= */
interface User {
  id: string
  name: string
  email?: string
  role: string
  department: string
}

const USERS: User[] = [
  { id: "u1", name: "Rahul Sharma", role: "ESG Manager", department: "Sustainability" },
  { id: "u2", name: "Neha Verma", role: "Compliance Analyst", department: "Legal & Compliance" },
  { id: "u3", name: "External Auditor", role: "Audit Lead", department: "External Audit" },
  { id: "u4", name: "Arun Kumar", role: "Data Analyst", department: "IT" },
  { id: "u5", name: "Priya Singh", role: "Operations Manager", department: "Operations" },
]

interface WorkflowStep {
  id: string
  type: "start" | "task" | "decision" | "approval" | "end"
  title: string
  description: string
  x: number
  y: number
  assignee?: User
  config?: Record<string, unknown>
  estimatedTime?: number
  dueDate?: string
  priority?: "low" | "medium" | "high" | "critical"
  status?: "pending" | "in-progress" | "completed" | "blocked"
  dependencies?: string[]
}

interface Workflow {
  id: string
  name: string
  description: string
  framework?: string
  totalEstimatedTime?: number
  startDate?: string
  endDate?: string
  steps: WorkflowStep[]
  connections: Array<{ from: string; to: string }>
}

/* ================= COMPONENT ================= */

export function WorkflowBuilderContent() {
  const searchParams = useSearchParams()
  const frameworkFromUrl = searchParams.get("framework")
  const nameFromUrl = searchParams.get("name")
  const workflowIdFromUrl = searchParams.get("workflowId")

  const [selectedFramework, setSelectedFramework] = useState("")
  const [workflowName, setWorkflowName] = useState("New Workflow")
  const [showSaveDialog, setShowSaveDialog] = useState(false)
  const [selectedStep, setSelectedStep] = useState<WorkflowStep | null>(null)
  const [connectingFrom, setConnectingFrom] = useState<string | null>(null)
  const [timeline, setTimeline] = useState({
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(new Date().setMonth(new Date().getMonth() + 3)).toISOString().split('T')[0],
  })

  const [workflow, setWorkflow] = useState<Workflow>({
    id: "1",
    name: "New Workflow",
    description: "Create a new compliance workflow",
    startDate: new Date().toISOString(),
    endDate: new Date(new Date().setMonth(new Date().getMonth() + 3)).toISOString(),
    totalEstimatedTime: 0,
    steps: [
      {
        id: "start-1",
        type: "start",
        title: "Start",
        description: "Workflow starts here",
        x: 100,
        y: 100,
        estimatedTime: 8,
        dueDate: new Date(new Date().setDate(new Date().getDate() + 7)).toISOString().split('T')[0],
        priority: "medium",
        status: "pending",
      },
    ],
    connections: [],
  })

  /* ================= EFFECTS ================= */

  useEffect(() => {
    if (frameworkFromUrl) {
      setSelectedFramework(frameworkFromUrl)
      
      if (nameFromUrl) {
        setWorkflowName(decodeURIComponent(nameFromUrl))
      } else {
        setWorkflowName(`${frameworkFromUrl} Compliance Workflow`)
      }

      // Load demo workflow based on framework
      const demoWorkflows: Record<string, () => Workflow> = {
        "GRI Standards": createGRIDemoWorkflow,
        "SASB": createSASBDemoWorkflow,
        "TCFD": createTCFDDemoWorkflow,
        "GHG Protocol": createGRIDemoWorkflow,
        "CDP": createTCFDDemoWorkflow,
        "EU Taxonomy": createGRIDemoWorkflow,
        "SDGs": createSASBDemoWorkflow,
        "ISO 14001": createGRIDemoWorkflow,
        "B Corp Certification": createSASBDemoWorkflow,
      }

      const createDemoWorkflow = demoWorkflows[frameworkFromUrl]
      if (createDemoWorkflow) {
        const demoWorkflow = createDemoWorkflow()
        if (nameFromUrl) {
          demoWorkflow.name = decodeURIComponent(nameFromUrl)
        }
        if (workflowIdFromUrl) {
          demoWorkflow.id = workflowIdFromUrl
        }
        setWorkflow(demoWorkflow)
        setTimeline({
          startDate: demoWorkflow.startDate ? new Date(demoWorkflow.startDate).toISOString().split('T')[0] : timeline.startDate,
          endDate: demoWorkflow.endDate ? new Date(demoWorkflow.endDate).toISOString().split('T')[0] : timeline.endDate,
        })
      }
    }
  }, [frameworkFromUrl, nameFromUrl, workflowIdFromUrl])

  /* ================= ACTIONS ================= */

  const addStep = (type: WorkflowStep["type"]) => {
    const lastStep = workflow.steps[workflow.steps.length - 1]
    const newStep: WorkflowStep = {
      id: `${type}-${Date.now()}`,
      type,
      title: `${type.charAt(0).toUpperCase() + type.slice(1)} Step`,
      description: `New ${type} step`,
      x: lastStep ? lastStep.x : 500,
      y: lastStep ? lastStep.y + 120 : 50,
      estimatedTime: 8,
      dueDate: new Date(new Date().setDate(new Date().getDate() + 14)).toISOString().split('T')[0],
      priority: "medium",
      status: "pending",
    }

    setWorkflow((prev) => ({
      ...prev,
      steps: [...prev.steps, newStep],
    }))
  }

  const updateStep = (stepId: string, updates: Partial<WorkflowStep>) => {
    setWorkflow((prev) => ({
      ...prev,
      steps: prev.steps.map((step) =>
        step.id === stepId ? { ...step, ...updates } : step
      ),
    }))

    if (selectedStep?.id === stepId) {
      setSelectedStep({ ...selectedStep, ...updates })
    }
  }

  const deleteStep = (stepId: string) => {
    const startSteps = workflow.steps.filter(s => s.type === "start")
    if (startSteps.length === 1 && startSteps[0].id === stepId) {
      alert("Cannot delete the only start step")
      return
    }

    setWorkflow((prev) => ({
      ...prev,
      steps: prev.steps.filter((s) => s.id !== stepId),
      connections: prev.connections.filter(
        (c) => c.from !== stepId && c.to !== stepId
      ),
    }))

    setSelectedStep(null)
  }

  const connectSteps = (fromId: string, toId: string) => {
    if (fromId === toId) {
      alert("Cannot connect a step to itself")
      setConnectingFrom(null)
      return
    }

    const exists = workflow.connections.some(
      (c) => c.from === fromId && c.to === toId
    )
    
    if (exists) {
      alert("Connection already exists between these steps")
      setConnectingFrom(null)
      return
    }

    setWorkflow((prev) => ({
      ...prev,
      connections: [...prev.connections, { from: fromId, to: toId }],
    }))
    setConnectingFrom(null)
  }

  const calculateTotalTime = () => {
    return workflow.steps.reduce((sum, step) => sum + (step.estimatedTime || 0), 0)
  }

  const saveWorkflow = () => {
    const totalTime = calculateTotalTime()
    const payload = {
      ...workflow,
      name: workflowName,
      framework: selectedFramework,
      totalEstimatedTime: totalTime,
      startDate: timeline.startDate,
      endDate: timeline.endDate,
      lastUpdated: new Date().toISOString(),
    }

    console.log("Workflow saved:", payload)
    alert(`Workflow "${workflowName}" saved successfully!\nTotal estimated time: ${totalTime} hours`)
    setShowSaveDialog(false)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  const handleStepSelection = (step: { id: string } | null) => {
    if (connectingFrom && step) {
      connectSteps(connectingFrom, step.id)
    } else {
      if (step) {
        const fullStep = workflow.steps.find(s => s.id === step.id)
        setSelectedStep(fullStep || null)
      } else {
        setSelectedStep(null)
      }
    }
  }

  /* ================= DEMO WORKFLOWS ================= */

  const createGRIDemoWorkflow = (): Workflow => {
    const startDate = new Date()
    const endDate = new Date(startDate)
    endDate.setMonth(endDate.getMonth() + 3)
    
    return {
      id: "gri-workflow-1",
      name: "GRI Standards Compliance",
      description: "Complete GRI Standards reporting workflow with quarterly timeline",
      framework: "GRI Standards",
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      totalEstimatedTime: 120,
      steps: [
        {
          id: "start",
          type: "start",
          title: "Framework Assigned",
          description: "GRI Standards assigned by ESG Admin",
          x: 500,
          y: 50,
          assignee: USERS[0],
          estimatedTime: 8,
          dueDate: new Date(startDate.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          priority: "high",
          status: "completed",
        },
        {
          id: "analyze",
          type: "task",
          title: "Analyze GRI Standards",
          description: "Identify applicable disclosures and material topics",
          x: 500,
          y: 170,
          assignee: USERS[0],
          estimatedTime: 40,
          dueDate: new Date(startDate.getTime() + 21 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          priority: "high",
          status: "in-progress",
          dependencies: ["start"],
        },
        {
          id: "select",
          type: "task",
          title: "Select GRI Questions",
          description: "Choose relevant questions and disclosure requirements",
          x: 500,
          y: 290,
          assignee: USERS[0],
          estimatedTime: 24,
          dueDate: new Date(startDate.getTime() + 35 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          priority: "medium",
          status: "pending",
          dependencies: ["analyze"],
        },
        {
          id: "data-collect",
          type: "task",
          title: "Collect Data",
          description: "Gather environmental, social, and governance data",
          x: 350,
          y: 410,
          assignee: USERS[3],
          estimatedTime: 60,
          dueDate: new Date(startDate.getTime() + 56 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          priority: "high",
          status: "pending",
          dependencies: ["select"],
        },
        {
          id: "fill",
          type: "task",
          title: "Fill Answers & Evidence",
          description: "Provide answers and upload supporting documentation",
          x: 650,
          y: 410,
          assignee: USERS[1],
          estimatedTime: 48,
          dueDate: new Date(startDate.getTime() + 70 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          priority: "medium",
          status: "pending",
          dependencies: ["data-collect"],
        },
        {
          id: "internal-review",
          type: "approval",
          title: "Internal Review",
          description: "Management review of collected data",
          x: 500,
          y: 530,
          assignee: USERS[4],
          estimatedTime: 16,
          dueDate: new Date(startDate.getTime() + 77 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          priority: "medium",
          status: "pending",
          dependencies: ["fill"],
        },
        {
          id: "audit",
          type: "approval",
          title: "External Audit",
          description: "External auditor validates data and compliance",
          x: 500,
          y: 650,
          assignee: USERS[2],
          estimatedTime: 32,
          dueDate: new Date(startDate.getTime() + 84 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          priority: "critical",
          status: "pending",
          dependencies: ["internal-review"],
        },
        {
          id: "end",
          type: "end",
          title: "Report Published",
          description: "Final GRI report published and distributed",
          x: 500,
          y: 770,
          assignee: USERS[0],
          estimatedTime: 8,
          dueDate: new Date(startDate.getTime() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          priority: "high",
          status: "pending",
          dependencies: ["audit"],
        },
      ],
      connections: [
        { from: "start", to: "analyze" },
        { from: "analyze", to: "select" },
        { from: "select", to: "data-collect" },
        { from: "select", to: "fill" },
        { from: "data-collect", to: "fill" },
        { from: "fill", to: "internal-review" },
        { from: "internal-review", to: "audit" },
        { from: "audit", to: "end" },
      ],
    }
  }

  const createSASBDemoWorkflow = (): Workflow => {
    const startDate = new Date()
    const endDate = new Date(startDate)
    endDate.setMonth(endDate.getMonth() + 2)
    
    return {
      id: "sasb-workflow-1",
      name: "SASB Compliance",
      description: "Industry-specific SASB metrics reporting",
      framework: "SASB",
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      totalEstimatedTime: 80,
      steps: [
        {
          id: "start",
          type: "start",
          title: "Industry Analysis",
          description: "Identify relevant SASB industry standards",
          x: 500,
          y: 50,
          assignee: USERS[0],
          estimatedTime: 16,
          dueDate: new Date(startDate.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          priority: "high",
          status: "completed",
        },
        {
          id: "metrics",
          type: "task",
          title: "Select Metrics",
          description: "Choose industry-specific financial and sustainability metrics",
          x: 500,
          y: 170,
          assignee: USERS[0],
          estimatedTime: 24,
          dueDate: new Date(startDate.getTime() + 21 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          priority: "high",
          status: "in-progress",
          dependencies: ["start"],
        },
        {
          id: "data",
          type: "task",
          title: "Collect Financial Data",
          description: "Gather financial and sustainability performance data",
          x: 500,
          y: 290,
          assignee: USERS[3],
          estimatedTime: 40,
          dueDate: new Date(startDate.getTime() + 42 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          priority: "medium",
          status: "pending",
          dependencies: ["metrics"],
        },
        {
          id: "review",
          type: "approval",
          title: "Financial Review",
          description: "Finance team reviews metrics and disclosures",
          x: 500,
          y: 410,
          assignee: USERS[4],
          estimatedTime: 16,
          dueDate: new Date(startDate.getTime() + 49 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          priority: "critical",
          status: "pending",
          dependencies: ["data"],
        },
        {
          id: "end",
          type: "end",
          title: "SASB Report Complete",
          description: "Industry-specific report ready for investors",
          x: 500,
          y: 530,
          assignee: USERS[0],
          estimatedTime: 8,
          dueDate: new Date(startDate.getTime() + 56 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          priority: "high",
          status: "pending",
          dependencies: ["review"],
        },
      ],
      connections: [
        { from: "start", to: "metrics" },
        { from: "metrics", to: "data" },
        { from: "data", to: "review" },
        { from: "review", to: "end" },
      ],
    }
  }

  const createTCFDDemoWorkflow = (): Workflow => {
    const startDate = new Date()
    const endDate = new Date(startDate)
    endDate.setMonth(endDate.getMonth() + 4)
    
    return {
      id: "tcfd-workflow-1",
      name: "TCFD Climate Reporting",
      description: "Climate-related financial disclosures workflow",
      framework: "TCFD",
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      totalEstimatedTime: 160,
      steps: [
        {
          id: "start",
          type: "start",
          title: "Governance Setup",
          description: "Establish climate governance framework and committee",
          x: 500,
          y: 50,
          assignee: USERS[0],
          estimatedTime: 24,
          dueDate: new Date(startDate.getTime() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          priority: "high",
          status: "completed",
        },
        {
          id: "strategy",
          type: "task",
          title: "Climate Strategy Development",
          description: "Develop climate-related business strategies",
          x: 500,
          y: 170,
          assignee: USERS[0],
          estimatedTime: 48,
          dueDate: new Date(startDate.getTime() + 42 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          priority: "high",
          status: "in-progress",
          dependencies: ["start"],
        },
        {
          id: "risk",
          type: "task",
          title: "Risk Assessment",
          description: "Assess physical and transition climate risks",
          x: 500,
          y: 290,
          assignee: USERS[1],
          estimatedTime: 64,
          dueDate: new Date(startDate.getTime() + 84 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          priority: "medium",
          status: "pending",
          dependencies: ["strategy"],
        },
        {
          id: "metrics",
          type: "task",
          title: "Metrics & Targets",
          description: "Set science-based targets and performance metrics",
          x: 500,
          y: 410,
          assignee: USERS[3],
          estimatedTime: 40,
          dueDate: new Date(startDate.getTime() + 98 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          priority: "medium",
          status: "pending",
          dependencies: ["risk"],
        },
        {
          id: "review",
          type: "approval",
          title: "Board Review",
          description: "Board approves climate disclosures and strategy",
          x: 500,
          y: 530,
          assignee: USERS[4],
          estimatedTime: 16,
          dueDate: new Date(startDate.getTime() + 105 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          priority: "critical",
          status: "pending",
          dependencies: ["metrics"],
        },
        {
          id: "end",
          type: "end",
          title: "TCFD Report Published",
          description: "Climate disclosures published for stakeholders",
          x: 500,
          y: 650,
          assignee: USERS[0],
          estimatedTime: 8,
          dueDate: new Date(startDate.getTime() + 112 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          priority: "high",
          status: "pending",
          dependencies: ["review"],
        },
      ],
      connections: [
        { from: "start", to: "strategy" },
        { from: "strategy", to: "risk" },
        { from: "risk", to: "metrics" },
        { from: "metrics", to: "review" },
        { from: "review", to: "end" },
      ],
    }
  }

  /* ================= UI ================= */

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">
            {workflowName}
          </h2>
          <p className="text-gray-600">
            Building workflow for: <span className="font-medium text-green-600">{selectedFramework || "No Framework"}</span>
          </p>
          <div className="flex items-center gap-6 mt-2">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <CalendarDays className="w-4 h-4" />
              <span>Timeline: {formatDate(timeline.startDate)} - {formatDate(timeline.endDate)}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Clock className="w-4 h-4" />
              <span>Total Estimated Time: {calculateTotalTime()} hours</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <User className="w-4 h-4" />
              <span>{workflow.steps.length} steps</span>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => {
              if (selectedStep) {
                setConnectingFrom(selectedStep.id)
              } else {
                alert("Please select a step first to start connecting")
              }
            }}
            disabled={!selectedStep}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Link className="h-5 w-5" />
            Connect Step
          </button>

          <button
            onClick={() => setShowSaveDialog(true)}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Save className="h-5 w-5" />
            Save Workflow
          </button>

          <a
            href="/workflow/list"
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
            Back to List
          </a>
        </div>
      </div>

      {/* Workflow Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Steps</p>
              <p className="text-2xl font-bold text-gray-900">{workflow.steps.length}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Hours</p>
              <p className="text-2xl font-bold text-gray-900">{calculateTotalTime()}</p>
            </div>
            <Clock className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">High Priority</p>
              <p className="text-2xl font-bold text-gray-900">
                {workflow.steps.filter(s => s.priority === 'high' || s.priority === 'critical').length}
              </p>
            </div>
            <AlertCircle className="w-8 h-8 text-amber-600" />
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Team Members</p>
              <p className="text-2xl font-bold text-gray-900">
                {new Set(workflow.steps.filter(s => s.assignee).map(s => s.assignee?.id)).size}
              </p>
            </div>
            <User className="w-8 h-8 text-purple-600" />
          </div>
        </div>
      </div>

      {/* Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[600px]">
        <div className="lg:col-span-3 bg-white rounded-xl border border-gray-200 p-4">
          <WorkflowCanvas
            workflow={workflow}
            selectedStep={selectedStep}
            onSelectStep={handleStepSelection}
            onConnectSteps={connectSteps}
            onUpdateStep={updateStep}
            connectingFrom={connectingFrom}
          />
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <h3 className="text-lg font-semibold mb-4">Add Steps</h3>

          <div className="space-y-2 mb-6">
            {["task", "decision", "approval", "end"].map((type) => (
              <button
                key={type}
                onClick={() => addStep(type as WorkflowStep["type"])}
                className="w-full text-left px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <span className="font-medium text-gray-700">
                  + Add {type.charAt(0).toUpperCase() + type.slice(1)} Step
                </span>
              </button>
            ))}
          </div>

          {selectedStep && (
            <div className="border-t pt-4">
              <h3 className="text-lg font-semibold mb-4">Edit Step Details</h3>
              <WorkflowStepPanel
                step={selectedStep}
                users={USERS}
                timeline={timeline}
                onUpdate={(updates) => {
                  updateStep(selectedStep.id, updates)
                  setSelectedStep({...selectedStep, ...updates})
                }}
                onDelete={() => deleteStep(selectedStep.id)}
              />
            </div>
          )}

          {!selectedStep && (
            <div className="text-center py-8 text-gray-500">
              <p>Select a step to edit its properties</p>
            </div>
          )}

          {/* Timeline Settings */}
          <div className="border-t pt-4 mt-4">
            <h3 className="text-lg font-semibold mb-4">Workflow Timeline</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Start Date
                </label>
                <input
                  type="date"
                  value={timeline.startDate}
                  onChange={(e) => setTimeline({...timeline, startDate: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  End Date
                </label>
                <input
                  type="date"
                  value={timeline.endDate}
                  onChange={(e) => setTimeline({...timeline, endDate: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Connection Helper */}
      <ConnectionHelper
        isConnecting={!!connectingFrom}
        connectingFrom={connectingFrom}
        steps={workflow.steps}
        onCancel={() => setConnectingFrom(null)}
        onComplete={(toId) => {
          if (connectingFrom) {
            connectSteps(connectingFrom, toId)
          }
        }}
      />

      {/* Save Dialog */}
      {showSaveDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl w-full max-w-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Save Workflow</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Workflow Name
                </label>
                <input
                  value={workflowName}
                  onChange={(e) => setWorkflowName(e.target.value)}
                  placeholder="Workflow Name"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Framework
                </label>
                <select
                  value={selectedFramework}
                  disabled={!!frameworkFromUrl}
                  onChange={(e) => setSelectedFramework(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:opacity-60"
                >
                  <option value="">Select Framework</option>
                  <option value="GRI Standards">GRI Standards</option>
                  <option value="SASB">SASB</option>
                  <option value="TCFD">TCFD</option>
                  <option value="GHG Protocol">GHG Protocol</option>
                  <option value="CDP">CDP</option>
                  <option value="EU Taxonomy">EU Taxonomy</option>
                  <option value="SDGs">SDGs</option>
                  <option value="ISO 14001">ISO 14001</option>
                  <option value="B Corp Certification">B Corp Certification</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={timeline.startDate}
                    onChange={(e) => setTimeline({...timeline, startDate: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={timeline.endDate}
                    onChange={(e) => setTimeline({...timeline, endDate: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Total Steps:</span>
                  <span className="font-medium">{workflow.steps.length}</span>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm text-gray-600">Total Estimated Time:</span>
                  <span className="font-medium">{calculateTotalTime()} hours</span>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm text-gray-600">Timeline:</span>
                  <span className="font-medium">{formatDate(timeline.startDate)} - {formatDate(timeline.endDate)}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button 
                onClick={() => setShowSaveDialog(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={saveWorkflow}
                disabled={!workflowName || !selectedFramework}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
              >
                Save Workflow
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}