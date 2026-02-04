"use client"

import { ProtectedLayout } from "@/components/protected-layout"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  MoreVertical, 
  Edit, 
  Trash2, 
  Play, 
  Pause, 
  CheckCircle, 
  AlertCircle,
  Eye,
  Copy,
  Share2,
  Calendar,
  Users,
  FileText,
  BarChart3,
  ChevronRight,
  FolderPlus,
  RefreshCw
} from "lucide-react"

// Mock data for workflows
const initialWorkflows = [
  {
    id: 1,
    name: "Annual ESG Reporting",
    description: "Complete ESG disclosure for fiscal year 2024",
    framework: "GRI Standards",
    status: "active",
    progress: 78,
    steps: 12,
    lastUpdated: "2024-01-15",
    dueDate: "2024-03-31",
    assignedTo: "Sarah Chen",
    notifications: 3
  },
  {
    id: 2,
    name: "Carbon Footprint Analysis",
    description: "Quarterly carbon emissions calculation",
    framework: "GHG Protocol",
    status: "active",
    progress: 45,
    steps: 8,
    lastUpdated: "2024-01-14",
    dueDate: "2024-02-15",
    assignedTo: "Michael Rodriguez",
    notifications: 1
  },
  {
    id: 3,
    name: "Diversity & Inclusion Survey",
    description: "Employee diversity metrics collection",
    framework: "SASB",
    status: "draft",
    progress: 30,
    steps: 6,
    lastUpdated: "2024-01-10",
    dueDate: "2024-02-28",
    assignedTo: "Alex Johnson",
    notifications: 0
  },
  {
    id: 4,
    name: "Supply Chain Assessment",
    description: "Vendor sustainability evaluation",
    framework: "Not Assigned",
    status: "pending",
    progress: 0,
    steps: 10,
    lastUpdated: "2024-01-05",
    dueDate: "2024-04-30",
    assignedTo: "Unassigned",
    notifications: 5
  },
  {
    id: 5,
    name: "TCFD Compliance",
    description: "Climate-related financial disclosures",
    framework: "TCFD",
    status: "completed",
    progress: 100,
    steps: 14,
    lastUpdated: "2023-12-20",
    dueDate: "2023-12-31",
    assignedTo: "You",
    notifications: 0
  }
]

// Available frameworks
const availableFrameworks = [
  "GRI Standards",
  "SASB",
  "TCFD",
  "GHG Protocol",
  "CDP",
  "EU Taxonomy",
  "SDGs",
  "ISO 14001",
  "B Corp Certification"
]

export default function WorkflowListPage() {
  const router = useRouter()
  const [workflows, setWorkflows] = useState(initialWorkflows)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [showAddModal, setShowAddModal] = useState(false)
  const [showFrameworkModal, setShowFrameworkModal] = useState(false)
  const [selectedWorkflow, setSelectedWorkflow] = useState<any>(null)
  const [newFramework, setNewFramework] = useState("")
  const [newWorkflowData, setNewWorkflowData] = useState({
    name: "",
    description: "",
    framework: ""
  })

  // Filter workflows
  const filteredWorkflows = workflows.filter(workflow => {
    const matchesSearch = workflow.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         workflow.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         workflow.framework.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || workflow.status === statusFilter
    return matchesSearch && matchesStatus
  })

  // Add new workflow
  const handleAddWorkflow = () => {
    if (!newWorkflowData.name.trim()) {
      alert("Please enter a workflow name")
      return
    }

    const newWorkflow = {
      id: workflows.length + 1,
      name: newWorkflowData.name,
      description: newWorkflowData.description,
      framework: newWorkflowData.framework || "Not Assigned",
      status: "draft",
      progress: 0,
      steps: 0,
      lastUpdated: new Date().toISOString().split('T')[0],
      dueDate: "2024-06-30",
      assignedTo: "You",
      notifications: 0
    }
    
    setWorkflows([newWorkflow, ...workflows])
    setShowAddModal(false)
    setNewWorkflowData({ name: "", description: "", framework: "" })
    
    // Redirect to workflow builder with the new workflow data
    router.push(`/workflow/builder?framework=${newWorkflowData.framework}&name=${encodeURIComponent(newWorkflowData.name)}`)
  }

  // Assign framework
  const handleAssignFramework = (workflowId: number, framework: string) => {
    setWorkflows(workflows.map(w => 
      w.id === workflowId ? { ...w, framework } : w
    ))
  }

  // Add custom framework
  const handleAddCustomFramework = () => {
    if (newFramework.trim()) {
      availableFrameworks.push(newFramework)
      setNewFramework("")
      setShowFrameworkModal(false)
    }
  }

  // Delete workflow
  const handleDeleteWorkflow = (id: number) => {
    if (confirm("Are you sure you want to delete this workflow?")) {
      setWorkflows(workflows.filter(w => w.id !== id))
    }
  }

  // Duplicate workflow
  const handleDuplicateWorkflow = (workflow: any) => {
    const duplicate = {
      ...workflow,
      id: workflows.length + 1,
      name: `${workflow.name} (Copy)`,
      status: "draft",
      progress: 0,
      lastUpdated: new Date().toISOString().split('T')[0]
    }
    setWorkflows([duplicate, ...workflows])
  }

  // Navigate to workflow builder for existing workflow
  const handleEditWorkflow = (workflow: any) => {
    router.push(`/workflow/builder?framework=${workflow.framework}&name=${encodeURIComponent(workflow.name)}&workflowId=${workflow.id}`)
  }

  // Navigate to workflow builder for assigned framework
  const handleNavigateToBuilderWithFramework = (workflow: any, framework: string) => {
    // First update the framework
    const updatedWorkflows = workflows.map(w => 
      w.id === workflow.id ? { ...w, framework } : w
    )
    setWorkflows(updatedWorkflows)
    setSelectedWorkflow(null)
    
    // Then navigate to builder
    router.push(`/workflow/builder?framework=${framework}&name=${encodeURIComponent(workflow.name)}&workflowId=${workflow.id}`)
  }

  // Status badge component
  const StatusBadge = ({ status }: { status: string }) => {
    const config: Record<string, { color: string; icon: any }> = {
      active: { color: "bg-green-100 text-green-800", icon: <Play className="w-3 h-3" /> },
      draft: { color: "bg-blue-100 text-blue-800", icon: <Edit className="w-3 h-3" /> },
      pending: { color: "bg-yellow-100 text-yellow-800", icon: <AlertCircle className="w-3 h-3" /> },
      completed: { color: "bg-gray-100 text-gray-800", icon: <CheckCircle className="w-3 h-3" /> }
    }
    const { color, icon } = config[status] || config.draft

    return (
      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${color}`}>
        {icon}
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    )
  }

  return (
    <ProtectedLayout>
      {/* Header Section */}
      <div className="p-6 pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Workflow Management</h2>
            <p className="text-gray-600 mt-1">Design and manage compliance workflows with visual steps</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={() => router.push(`/workflow/builder`)}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Workflow
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-xl border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Workflows</p>
                <p className="text-2xl font-bold text-gray-900">{workflows.length}</p>
              </div>
              <BarChart3 className="w-8 h-8 text-green-600" />
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-xl border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active</p>
                <p className="text-2xl font-bold text-gray-900">
                  {workflows.filter(w => w.status === "active").length}
                </p>
              </div>
              <Play className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-xl border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Due This Month</p>
                <p className="text-2xl font-bold text-gray-900">2</p>
              </div>
              <Calendar className="w-8 h-8 text-amber-600" />
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-xl border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Team Members</p>
                <p className="text-2xl font-bold text-gray-900">8</p>
              </div>
              <Users className="w-8 h-8 text-purple-600" />
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white p-4 rounded-xl border border-gray-200 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search workflows by name, framework, or description..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="draft">Draft</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
              </select>
              
              <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <Filter className="w-5 h-5 text-gray-600" />
              </button>
              
              <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <Download className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Workflows Table */}
      <div className="px-6">
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Workflow Details
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Framework
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Progress
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Due Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredWorkflows.map((workflow) => (
                  <tr key={workflow.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                            <FileText className="w-5 h-5 text-green-600" />
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-900">{workflow.name}</h3>
                            <p className="text-sm text-gray-500">{workflow.description}</p>
                            <div className="flex items-center gap-4 mt-1">
                              <span className="text-xs text-gray-500">
                                {workflow.steps} steps • Updated {workflow.lastUpdated}
                              </span>
                              {workflow.notifications > 0 && (
                                <span className="inline-flex items-center gap-1 text-xs text-amber-600">
                                  <AlertCircle className="w-3 h-3" />
                                  {workflow.notifications} notifications
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4">
                      {workflow.framework === "Not Assigned" ? (
                        <div className="relative">
                          <button
                            onClick={() => setSelectedWorkflow(workflow)}
                            className="text-red-600 text-sm font-medium hover:text-red-700"
                          >
                            Assign Framework →
                          </button>
                          {selectedWorkflow?.id === workflow.id && (
                            <div className="absolute z-10 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg">
                              <div className="p-2 max-h-60 overflow-y-auto">
                                {availableFrameworks.map((framework) => (
                                  <button
                                    key={framework}
                                    onClick={() => handleNavigateToBuilderWithFramework(workflow, framework)}
                                    className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 rounded"
                                  >
                                    {framework}
                                  </button>
                                ))}
                              </div>
                              <div className="border-t p-2">
                                <button
                                  onClick={() => {
                                    setShowFrameworkModal(true)
                                    setSelectedWorkflow(null)
                                  }}
                                  className="w-full text-left px-3 py-2 text-sm text-green-600 hover:bg-green-50 rounded"
                                >
                                  + Add Custom Framework
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-gray-900">{workflow.framework}</span>
                          <button
                            onClick={() => handleEditWorkflow(workflow)}
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium ml-2"
                          >
                            Open Builder →
                          </button>
                        </div>
                      )}
                    </td>
                    
                    <td className="px-6 py-4">
                      <div className="w-32">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600">{workflow.progress}%</span>
                          <span className="text-gray-500">{workflow.steps} steps</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="h-2 rounded-full bg-green-600 transition-all duration-300"
                            style={{ width: `${workflow.progress}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4">
                      <StatusBadge status={workflow.status} />
                    </td>
                    
                    <td className="px-6 py-4">
                      <div>
                        <span className={`text-sm font-medium ${
                          new Date(workflow.dueDate) < new Date() ? 'text-red-600' : 'text-gray-900'
                        }`}>
                          {workflow.dueDate}
                        </span>
                        <p className="text-xs text-gray-500">{workflow.assignedTo}</p>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => handleDuplicateWorkflow(workflow)}
                          className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          title="Duplicate"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleEditWorkflow(workflow)}
                          className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Edit Workflow"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          className="p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                          title="Share"
                        >
                          <Share2 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteWorkflow(workflow.id)}
                          className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredWorkflows.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No workflows found</h3>
              <p className="text-gray-500 mb-4">Try adjusting your search or create a new workflow</p>
              <button 
                onClick={() => setShowAddModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Create First Workflow
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Add Workflow Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl w-full max-w-md">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Create New Workflow</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Workflow Name *
                  </label>
                  <input
                    type="text"
                    value={newWorkflowData.name}
                    onChange={(e) => setNewWorkflowData({...newWorkflowData, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="e.g., Annual Sustainability Report"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={newWorkflowData.description}
                    onChange={(e) => setNewWorkflowData({...newWorkflowData, description: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    rows={3}
                    placeholder="Describe the purpose of this workflow"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Framework (Optional)
                  </label>
                  <select 
                    value={newWorkflowData.framework}
                    onChange={(e) => setNewWorkflowData({...newWorkflowData, framework: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="">Choose a framework (optional)</option>
                    {availableFrameworks.map((framework) => (
                      <option key={framework} value={framework}>{framework}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
            <div className="border-t px-6 py-4 flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowAddModal(false)
                  setNewWorkflowData({ name: "", description: "", framework: "" })
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddWorkflow}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Create & Open Builder
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Framework Modal */}
      {showFrameworkModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl w-full max-w-md">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Framework</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Framework Name
                  </label>
                  <input
                    type="text"
                    value={newFramework}
                    onChange={(e) => setNewFramework(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="e.g., Custom ESG Framework"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description (Optional)
                  </label>
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    rows={2}
                    placeholder="Brief description of this framework"
                  />
                </div>
              </div>
            </div>
            <div className="border-t px-6 py-4 flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowFrameworkModal(false)
                  setNewFramework("")
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddCustomFramework}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Add Framework
              </button>
            </div>
          </div>
        </div>
      )}
    </ProtectedLayout>
  )
}