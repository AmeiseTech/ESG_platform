"use client"

import { useState } from "react"
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  CheckCircle, 
  AlertCircle, 
  Download, 
  Filter,
  BarChart3,
  Users,
  Calendar,
  ChevronDown,
  Eye,
  Share2,
  Zap,
  Globe,
  Building,
  Shield,
  Target,
  TrendingUp,
  MoreVertical,
  Check,
  X,
  RefreshCw,
  Copy,
  FileText
} from "lucide-react"
import { FrameworkDialog } from "@/features/framework/components/framework-dialog"

interface Framework {
  id: string
  name: string
  description: string
  status: "active" | "inactive" | "draft"
  coverage: number
  lastUpdated: string
  assignedTo: string[]
  category: "reporting" | "certification" | "regulation" | "voluntary"
  priority: "high" | "medium" | "low"
  deadline?: string
  complianceScore?: number
  documents?: number
}

const initialFrameworks: Framework[] = [
  {
    id: "1",
    name: "GRI Standards",
    description: "Global Reporting Initiative - Comprehensive sustainability reporting framework used worldwide",
    status: "active",
    coverage: 92,
    lastUpdated: "2025-01-15",
    assignedTo: ["ESG Team", "Reporting Department"],
    category: "reporting",
    priority: "high",
    deadline: "2025-03-31",
    complianceScore: 88,
    documents: 12
  },
  {
    id: "2",
    name: "SASB Standards",
    description: "Sustainability Accounting Standards Board - Industry-specific ESG metrics for investors",
    status: "active",
    coverage: 85,
    lastUpdated: "2025-01-10",
    assignedTo: ["Finance Team"],
    category: "reporting",
    priority: "high",
    deadline: "2025-02-28",
    complianceScore: 92,
    documents: 8
  },
  {
    id: "3",
    name: "TCFD Framework",
    description: "Task Force on Climate-related Financial Disclosures - Climate risk reporting",
    status: "active",
    coverage: 78,
    lastUpdated: "2025-01-08",
    assignedTo: ["Risk Management"],
    category: "regulation",
    priority: "high",
    deadline: "2025-04-15",
    complianceScore: 75,
    documents: 15
  },
  {
    id: "4",
    name: "ISO 14001",
    description: "Environmental Management System Standard - Certification framework",
    status: "inactive",
    coverage: 65,
    lastUpdated: "2024-12-20",
    assignedTo: ["Operations"],
    category: "certification",
    priority: "medium",
    complianceScore: 60,
    documents: 5
  },
  {
    id: "5",
    name: "UN SDGs",
    description: "United Nations Sustainable Development Goals - Global sustainability targets",
    status: "active",
    coverage: 88,
    lastUpdated: "2025-01-12",
    assignedTo: ["All Departments"],
    category: "voluntary",
    priority: "medium",
    complianceScore: 82,
    documents: 10
  },
  {
    id: "6",
    name: "CDP Climate",
    description: "Carbon Disclosure Project - Climate change reporting platform",
    status: "draft",
    coverage: 45,
    lastUpdated: "2025-01-05",
    assignedTo: ["Environmental Team"],
    category: "reporting",
    priority: "medium",
    deadline: "2025-06-30",
    complianceScore: 40,
    documents: 3
  },
  {
    id: "7",
    name: "EU Taxonomy",
    description: "European Union classification system for sustainable activities",
    status: "active",
    coverage: 72,
    lastUpdated: "2025-01-03",
    assignedTo: ["Legal & Compliance"],
    category: "regulation",
    priority: "high",
    deadline: "2024-12-31",
    complianceScore: 68,
    documents: 20
  },
  {
    id: "8",
    name: "B Corp Certification",
    description: "Business certification for social and environmental performance",
    status: "inactive",
    coverage: 30,
    lastUpdated: "2024-11-15",
    assignedTo: ["HR Department"],
    category: "certification",
    priority: "low",
    complianceScore: 25,
    documents: 2
  }
]

export function FrameworksContent() {
  const [frameworks, setFrameworks] = useState<Framework[]>(initialFrameworks)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingFramework, setEditingFramework] = useState<Framework | null>(null)
  const [selectedFramework, setSelectedFramework] = useState<Framework | null>(null)
  const [showAssignModal, setShowAssignModal] = useState(false)
  const [newAssignment, setNewAssignment] = useState("")

  const availableTeams = [
    "ESG Team",
    "Finance Team",
    "Reporting Department",
    "Environmental Team",
    "Operations",
    "Risk Management",
    "Legal & Compliance",
    "HR Department",
    "All Departments"
  ]

  const filteredFrameworks = frameworks.filter((f) => {
    const matchesSearch = 
      f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.assignedTo.some(team => team.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesStatus = statusFilter === "all" || f.status === statusFilter
    const matchesCategory = categoryFilter === "all" || f.category === categoryFilter
    const matchesPriority = priorityFilter === "all" || f.priority === priorityFilter

    return matchesSearch && matchesStatus && matchesCategory && matchesPriority
  })

  const handleAddFramework = (data: any) => {
    const newFramework: Framework = {
      ...data,
      id: Date.now().toString(),
      lastUpdated: new Date().toISOString().split("T")[0],
      assignedTo: [],
      complianceScore: 0,
      documents: 0
    }
    setFrameworks([...frameworks, newFramework])
    setDialogOpen(false)
  }

  const handleUpdateFramework = (data: any) => {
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
    if (confirm("Are you sure you want to delete this framework? This action cannot be undone.")) {
      setFrameworks(frameworks.filter((f) => f.id !== id))
    }
  }

  const handleEditFramework = (framework: Framework) => {
    setEditingFramework(framework)
    setDialogOpen(true)
  }

  const handleCloseDialog = () => {
    setDialogOpen(false)
    setEditingFramework(null)
  }

  const handleAssignTeam = () => {
    if (selectedFramework && newAssignment.trim()) {
      setFrameworks(frameworks.map(f => 
        f.id === selectedFramework.id 
          ? { 
              ...f, 
              assignedTo: [...f.assignedTo, newAssignment],
              status: f.status === "inactive" ? "draft" : f.status
            } 
          : f
      ))
      setNewAssignment("")
      setShowAssignModal(false)
      setSelectedFramework(null)
    }
  }

  const handleRemoveAssignment = (frameworkId: string, team: string) => {
    setFrameworks(frameworks.map(f => 
      f.id === frameworkId 
        ? { ...f, assignedTo: f.assignedTo.filter(t => t !== team) } 
        : f
    ))
  }

  const handleDuplicateFramework = (framework: Framework) => {
    const duplicate = {
      ...framework,
      id: Date.now().toString(),
      name: `${framework.name} (Copy)`,
      status: "draft" as const,
      assignedTo: [],
      lastUpdated: new Date().toISOString().split("T")[0]
    }
    setFrameworks([...frameworks, duplicate])
  }

  const getCategoryIcon = (category: string) => {
    switch(category) {
      case "reporting": return <FileText className="w-4 h-4" />
      case "certification": return <Shield className="w-4 h-4" />
      case "regulation": return <Building className="w-4 h-4" />
      case "voluntary": return <Target className="w-4 h-4" />
      default: return <Globe className="w-4 h-4" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case "high": return "bg-red-100 text-red-700"
      case "medium": return "bg-yellow-100 text-yellow-700"
      case "low": return "bg-green-100 text-green-700"
      default: return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">ESG Frameworks</h1>
          <p className="text-gray-600 mt-1">Manage compliance frameworks and assign them to teams</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setEditingFramework(null)
              setDialogOpen(true)
            }}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Framework
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Frameworks</p>
              <p className="text-2xl font-bold text-gray-900">
                {frameworks.filter(f => f.status === "active").length}
              </p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Assigned Teams</p>
              <p className="text-2xl font-bold text-gray-900">
                {new Set(frameworks.flatMap(f => f.assignedTo)).size}
              </p>
            </div>
            <Users className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg. Coverage</p>
              <p className="text-2xl font-bold text-gray-900">
                {Math.round(frameworks.reduce((acc, f) => acc + f.coverage, 0) / frameworks.length)}%
              </p>
            </div>
            <BarChart3 className="w-8 h-8 text-purple-600" />
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Upcoming Deadlines</p>
              <p className="text-2xl font-bold text-gray-900">
                {frameworks.filter(f => f.deadline && new Date(f.deadline) > new Date()).length}
              </p>
            </div>
            <Calendar className="w-8 h-8 text-amber-600" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl border border-gray-200">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by name, description, or assigned team..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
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
              <option value="inactive">Inactive</option>
              <option value="draft">Draft</option>
            </select>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="all">All Categories</option>
              <option value="reporting">Reporting</option>
              <option value="certification">Certification</option>
              <option value="regulation">Regulation</option>
              <option value="voluntary">Voluntary</option>
            </select>
            <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Frameworks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFrameworks.map((framework) => (
          <div
            key={framework.id}
            className="bg-white border border-gray-200 rounded-xl p-5 hover:border-green-300 hover:shadow-sm transition-all"
          >
            {/* Header with Status */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${
                  framework.status === "active" ? "bg-green-100 text-green-600" :
                  framework.status === "inactive" ? "bg-gray-100 text-gray-600" :
                  "bg-blue-100 text-blue-600"
                }`}>
                  {getCategoryIcon(framework.category)}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{framework.name}</h3>
                  <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full mt-1 ${
                    framework.status === "active" ? "bg-green-100 text-green-800" :
                    framework.status === "inactive" ? "bg-gray-100 text-gray-800" :
                    "bg-blue-100 text-blue-800"
                  }`}>
                    {framework.status === "active" ? <CheckCircle className="w-3 h-3" /> :
                     framework.status === "inactive" ? <X className="w-3 h-3" /> :
                     <AlertCircle className="w-3 h-3" />}
                    {framework.status.charAt(0).toUpperCase() + framework.status.slice(1)}
                  </span>
                </div>
              </div>
              <div className="relative">
                <button
                  onClick={() => setSelectedFramework(
                    selectedFramework?.id === framework.id ? null : framework
                  )}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <MoreVertical className="w-5 h-5 text-gray-500" />
                </button>
                {selectedFramework?.id === framework.id && (
                  <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                    <button
                      onClick={() => {
                        handleEditFramework(framework)
                        setSelectedFramework(null)
                      }}
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center gap-2"
                    >
                      <Edit2 className="w-4 h-4" />
                      Edit Framework
                    </button>
                    <button
                      onClick={() => {
                        handleDuplicateFramework(framework)
                        setSelectedFramework(null)
                      }}
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center gap-2"
                    >
                      <Copy className="w-4 h-4" />
                      Duplicate
                    </button>
                    <button
                      onClick={() => {
                        setShowAssignModal(true)
                        setSelectedFramework(framework)
                      }}
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center gap-2"
                    >
                      <Users className="w-4 h-4" />
                      Assign Team
                    </button>
                    <div className="border-t">
                      <button
                        onClick={() => {
                          handleDeleteFramework(framework.id)
                          setSelectedFramework(null)
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-600 mb-4 line-clamp-2">{framework.description}</p>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-gray-500 mb-1">Coverage</p>
                <div className="flex items-center gap-2">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full bg-green-600 transition-all"
                      style={{ width: `${framework.coverage}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium">{framework.coverage}%</span>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Compliance</p>
                <div className="flex items-center gap-2">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        (framework.complianceScore || 0) >= 80 ? "bg-green-600" :
                        (framework.complianceScore || 0) >= 60 ? "bg-yellow-600" :
                        "bg-red-600"
                      } transition-all`}
                      style={{ width: `${framework.complianceScore || 0}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium">{framework.complianceScore || 0}%</span>
                </div>
              </div>
            </div>

            {/* Assigned Teams */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-medium text-gray-700">Assigned Teams</p>
                <button
                  onClick={() => {
                    setSelectedFramework(framework)
                    setShowAssignModal(true)
                  }}
                  className="text-xs text-green-600 hover:text-green-700"
                >
                  + Add Team
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {framework.assignedTo.length > 0 ? (
                  framework.assignedTo.map((team) => (
                    <div key={team} className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded">
                      {team}
                      <button
                        onClick={() => handleRemoveAssignment(framework.id, team)}
                        className="hover:text-blue-900"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))
                ) : (
                  <span className="text-xs text-gray-500 italic">No teams assigned</span>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <div className="flex items-center gap-4">
                <span className={`text-xs px-2 py-1 rounded ${getPriorityColor(framework.priority)}`}>
                  {framework.priority.toUpperCase()} PRIORITY
                </span>
                {framework.documents && framework.documents > 0 && (
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <FileText className="w-3 h-3" />
                    {framework.documents} docs
                  </span>
                )}
              </div>
              <span className="text-xs text-gray-500">
                Updated: {framework.lastUpdated}
              </span>
            </div>
          </div>
        ))}
      </div>

      {filteredFrameworks.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
          <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No frameworks found</h3>
          <p className="text-gray-500 mb-6">Try adjusting your search filters or create a new framework</p>
          <button
            onClick={() => {
              setEditingFramework(null)
              setDialogOpen(true)
            }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Your First Framework
          </button>
        </div>
      )}

      {/* Assign Team Modal */}
      {showAssignModal && selectedFramework && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl w-full max-w-md">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Assign Team to {selectedFramework.name}
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Team
                  </label>
                  <select
                    value={newAssignment}
                    onChange={(e) => setNewAssignment(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="">Choose a team</option>
                    {availableTeams
                      .filter(team => !selectedFramework.assignedTo.includes(team))
                      .map(team => (
                        <option key={team} value={team}>{team}</option>
                      ))
                    }
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Or Enter New Team
                  </label>
                  <input
                    type="text"
                    value={newAssignment}
                    onChange={(e) => setNewAssignment(e.target.value)}
                    placeholder="Enter new team name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
            <div className="border-t px-6 py-4 flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowAssignModal(false)
                  setNewAssignment("")
                  setSelectedFramework(null)
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAssignTeam}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Assign Team
              </button>
            </div>
          </div>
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