"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { Download, Filter } from "lucide-react"

const complianceData = [
  { month: "Jan", completed: 65, pending: 35, overdue: 10 },
  { month: "Feb", completed: 72, pending: 28, overdue: 8 },
  { month: "Mar", completed: 78, pending: 22, overdue: 5 },
  { month: "Apr", completed: 85, pending: 15, overdue: 3 },
  { month: "May", completed: 88, pending: 12, overdue: 2 },
  { month: "Jun", completed: 92, pending: 8, overdue: 1 },
]

const frameworkData = [
  { name: "GRI", value: 45, color: "#3b82f6" },
  { name: "SASB", value: 30, color: "#10b981" },
  { name: "TCFD", value: 15, color: "#f59e0b" },
  { name: "ISO 14001", value: 10, color: "#8b5cf6" },
]

const kpiMetrics = [
  { label: "Overall Compliance", value: "92%", trend: "+5%", status: "positive" },
  { label: "Tasks Completed", value: "184/200", trend: "+12", status: "positive" },
  { label: "Avg Review Time", value: "2.3 days", trend: "-0.5 days", status: "positive" },
  { label: "Audit Score", value: "8.7/10", trend: "+0.3", status: "positive" },
]

export function ReportsContent() {
  const [dateRange, setDateRange] = useState("6m")
  const [selectedFramework, setSelectedFramework] = useState("all")

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Reports & Analytics</h1>
          <p className="text-sm text-muted-foreground mt-1">Track compliance metrics and performance</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>
      </div>

      {/* KPI Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiMetrics.map((metric) => (
          <Card key={metric.label} className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{metric.label}</p>
                <p className="text-2xl font-bold text-foreground mt-2">{metric.value}</p>
              </div>
              <Badge variant={metric.status === "positive" ? "default" : "secondary"} className="text-xs">
                {metric.trend}
              </Badge>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Compliance Trend */}
        <Card className="lg:col-span-2 p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Compliance Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={complianceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" stroke="var(--muted-foreground)" />
              <YAxis stroke="var(--muted-foreground)" />
              <Tooltip contentStyle={{ backgroundColor: "var(--background)", border: "1px solid var(--border)" }} />
              <Legend />
              <Bar dataKey="completed" fill="#10b981" name="Completed" />
              <Bar dataKey="pending" fill="#f59e0b" name="Pending" />
              <Bar dataKey="overdue" fill="#ef4444" name="Overdue" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Framework Distribution */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Framework Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={frameworkData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
              >
                {frameworkData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: "var(--background)", border: "1px solid var(--border)" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {frameworkData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-muted-foreground">{item.name}</span>
                </div>
                <span className="font-semibold text-foreground">{item.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Detailed Metrics Table */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Detailed Metrics</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold text-foreground">Metric</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Current</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Target</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { metric: "GRI Disclosure", current: "45/49", target: "49/49", status: "On Track" },
                { metric: "SASB Metrics", current: "28/30", target: "30/30", status: "On Track" },
                { metric: "TCFD Recommendations", current: "15/15", target: "15/15", status: "Complete" },
                { metric: "Data Quality Score", current: "8.9/10", target: "9.0/10", status: "On Track" },
              ].map((row) => (
                <tr key={row.metric} className="border-b border-border hover:bg-muted/50">
                  <td className="py-3 px-4 text-foreground">{row.metric}</td>
                  <td className="py-3 px-4 text-muted-foreground">{row.current}</td>
                  <td className="py-3 px-4 text-muted-foreground">{row.target}</td>
                  <td className="py-3 px-4">
                    <Badge variant={row.status === "Complete" ? "default" : "secondary"}>{row.status}</Badge>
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
