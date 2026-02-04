"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

const data = [
  { month: "Jan", compliance: 65, target: 80 },
  { month: "Feb", compliance: 72, target: 80 },
  { month: "Mar", compliance: 78, target: 80 },
  { month: "Apr", compliance: 82, target: 80 },
  { month: "May", compliance: 85, target: 80 },
  { month: "Jun", compliance: 87, target: 80 },
]

export function ComplianceChart() {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Compliance Trend</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" />
          <XAxis dataKey="month" stroke="#9ca3af" />
          <YAxis stroke="#9ca3af" />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1a1f2e",
              border: "1px solid #2d3748",
              borderRadius: "0.5rem",
            }}
            labelStyle={{ color: "#e4e6eb" }}
          />
          <Legend />
          <Bar dataKey="compliance" fill="#3b82f6" name="Compliance %" />
          <Bar dataKey="target" fill="#10b981" name="Target %" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
