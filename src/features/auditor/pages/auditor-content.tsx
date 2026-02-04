"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Eye, Download, Filter } from "lucide-react"

const auditLogs = [
  {
    id: 1,
    timestamp: "2024-06-15 14:32",
    user: "John Smith",
    action: "Submitted Task",
    resource: "GRI-101: Energy Consumption",
    status: "success",
    details: "Task submitted for review with 3 evidence files",
  },
  {
    id: 2,
    timestamp: "2024-06-15 13:15",
    user: "Sarah Johnson",
    action: "Approved Submission",
    resource: "SASB-205: Water Management",
    status: "success",
    details: "Submission approved after review",
  },
  {
    id: 3,
    timestamp: "2024-06-15 11:45",
    user: "Mike Chen",
    action: "Rejected Submission",
    resource: "TCFD-301: Climate Risk",
    status: "warning",
    details: "Submission rejected - missing evidence",
  },
  {
    id: 4,
    timestamp: "2024-06-15 10:20",
    user: "Emma Davis",
    action: "Uploaded Evidence",
    resource: "ISO-401: Certification",
    status: "success",
    details: "2 files uploaded (PDF, Excel)",
  },
  {
    id: 5,
    timestamp: "2024-06-15 09:00",
    user: "Admin",
    action: "Created Workflow",
    resource: "Q3 2024 Compliance",
    status: "success",
    details: "New workflow created with 12 tasks",
  },
]

const submissionStats = [
  { label: "Total Submissions", value: "156", color: "bg-blue-500" },
  { label: "Approved", value: "142", color: "bg-green-500" },
  { label: "Pending Review", value: "8", color: "bg-yellow-500" },
  { label: "Rejected", value: "6", color: "bg-red-500" },
]

export function AuditorContent() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")

  const filteredLogs = auditLogs.filter((log) => {
    const matchesSearch =
      log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.resource.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || log.status === filterStatus
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Auditor Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">View audit logs and submission history</p>
        </div>
        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
          <Download className="w-4 h-4" />
          Export Logs
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {submissionStats.map((stat) => (
          <Card key={stat.label} className="p-4">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-lg ${stat.color} opacity-20`} />
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Search and Filter */}
      <Card className="p-4">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by user, action, or resource..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
        </div>
      </Card>

      {/* Audit Logs Table */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Audit Logs</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold text-foreground">Timestamp</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">User</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Action</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Resource</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Details</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log) => (
                <tr key={log.id} className="border-b border-border hover:bg-muted/50">
                  <td className="py-3 px-4 text-muted-foreground">{log.timestamp}</td>
                  <td className="py-3 px-4 text-foreground font-medium">{log.user}</td>
                  <td className="py-3 px-4 text-foreground">{log.action}</td>
                  <td className="py-3 px-4 text-muted-foreground">{log.resource}</td>
                  <td className="py-3 px-4">
                    <Badge variant={log.status === "success" ? "default" : "secondary"}>
                      {log.status === "success" ? "Success" : "Warning"}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-muted-foreground text-xs">{log.details}</td>
                  <td className="py-3 px-4">
                    <Button variant="ghost" size="sm" className="gap-1">
                      <Eye className="w-4 h-4" />
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
