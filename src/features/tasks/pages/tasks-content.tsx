"use client"

import { useState } from "react"
import { Plus, Search, FileText } from "lucide-react"
import { TaskCard } from "../components/task-card"
import { TaskDialog } from "../components/task-dialog"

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

const initialTasks: Task[] = [
  {
    id: "1",
    title: "GRI 305-1 Energy Consumption Report",
    description: "Collect and document energy consumption data for all facilities",
    framework: "GRI Standards",
    assignee: "John Smith",
    dueDate: "2025-10-25",
    status: "in-progress",
    priority: "high",
    evidence: [{ id: "e1", name: "Energy_Report_Q3.pdf", type: "PDF", uploadedAt: "2025-10-15", size: "2.4 MB" }],
  },
  {
    id: "2",
    title: "SASB Water Usage Metrics",
    description: "Calculate and verify water usage metrics across operations",
    framework: "SASB Standards",
    assignee: "Sarah Johnson",
    dueDate: "2025-10-28",
    status: "pending",
    priority: "high",
    evidence: [],
  },
  {
    id: "3",
    title: "TCFD Climate Risk Assessment",
    description: "Conduct comprehensive climate risk assessment",
    framework: "TCFD Framework",
    assignee: "Mike Chen",
    dueDate: "2025-10-20",
    status: "overdue",
    priority: "high",
    evidence: [],
  },
  {
    id: "4",
    title: "Emissions Verification",
    description: "Third-party verification of emissions calculations",
    framework: "GRI Standards",
    assignee: "Emma Davis",
    dueDate: "2025-11-01",
    status: "pending",
    priority: "medium",
    evidence: [],
  },
  {
    id: "5",
    title: "Waste Management Documentation",
    description: "Document waste management procedures and metrics",
    framework: "ISO 14001",
    assignee: "John Smith",
    dueDate: "2025-10-30",
    status: "completed",
    priority: "medium",
    evidence: [
      { id: "e2", name: "Waste_Procedures.docx", type: "DOCX", uploadedAt: "2025-10-10", size: "1.2 MB" },
      { id: "e3", name: "Waste_Metrics_2025.xlsx", type: "XLSX", uploadedAt: "2025-10-12", size: "0.8 MB" },
    ],
  },
]

export function TasksContent() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [filterPriority, setFilterPriority] = useState<string>("all")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || task.status === filterStatus
    const matchesPriority = filterPriority === "all" || task.priority === filterPriority
    return matchesSearch && matchesStatus && matchesPriority
  })

  const handleAddTask = (data: Omit<Task, "id" | "evidence">) => {
    const newTask: Task = {
      ...data,
      id: Date.now().toString(),
      evidence: [],
    }
    setTasks([...tasks, newTask])
    setDialogOpen(false)
  }

  const handleUpdateTask = (data: Omit<Task, "id">) => {
    if (editingTask) {
      setTasks(
        tasks.map((t) =>
          t.id === editingTask.id
            ? {
                ...t,
                ...data,
              }
            : t,
        ),
      )
      setEditingTask(null)
      setDialogOpen(false)
    }
  }

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id))
  }

  const handleEditTask = (task: Task) => {
    setEditingTask(task)
    setDialogOpen(true)
  }

  const handleCloseDialog = () => {
    setDialogOpen(false)
    setEditingTask(null)
  }

  const handleAddEvidence = (taskId: string, file: File) => {
    setTasks(
      tasks.map((t) =>
        t.id === taskId
          ? {
              ...t,
              evidence: [
                ...t.evidence,
                {
                  id: Date.now().toString(),
                  name: file.name,
                  type: file.name.split(".").pop()?.toUpperCase() || "FILE",
                  uploadedAt: new Date().toISOString().split("T")[0],
                  size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
                },
              ],
            }
          : t,
      ),
    )
  }

  const handleRemoveEvidence = (taskId: string, evidenceId: string) => {
    setTasks(
      tasks.map((t) =>
        t.id === taskId
          ? {
              ...t,
              evidence: t.evidence.filter((e) => e.id !== evidenceId),
            }
          : t,
      ),
    )
  }

  const stats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.status === "completed").length,
    inProgress: tasks.filter((t) => t.status === "in-progress").length,
    overdue: tasks.filter((t) => t.status === "overdue").length,
  }

  return (
    <div className="p-8 space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">My Tasks</h2>
        <p className="text-muted-foreground">Manage compliance tasks and upload evidence</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-sm text-muted-foreground mb-1">Total Tasks</p>
          <p className="text-2xl font-bold text-foreground">{stats.total}</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-sm text-muted-foreground mb-1">In Progress</p>
          <p className="text-2xl font-bold text-primary">{stats.inProgress}</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-sm text-muted-foreground mb-1">Completed</p>
          <p className="text-2xl font-bold text-secondary">{stats.completed}</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-sm text-muted-foreground mb-1">Overdue</p>
          <p className="text-2xl font-bold text-destructive">{stats.overdue}</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-input border border-border rounded-md text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 bg-input border border-border rounded-md text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="overdue">Overdue</option>
          </select>

          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="px-3 py-2 bg-input border border-border rounded-md text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Priority</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <button
          onClick={() => {
            setEditingTask(null)
            setDialogOpen(true)
          }}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-5 h-5" />
          New Task
        </button>
      </div>

      {/* Tasks List */}
      <div className="space-y-4">
        {filteredTasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
            onAddEvidence={handleAddEvidence}
            onRemoveEvidence={handleRemoveEvidence}
          />
        ))}
      </div>

      {filteredTasks.length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No tasks found</p>
        </div>
      )}

      {/* Task Dialog */}
      <TaskDialog
        open={dialogOpen}
        onOpenChange={handleCloseDialog}
        task={editingTask}
        onSave={editingTask ? handleUpdateTask : handleAddTask}
      />
    </div>
  )
}
