"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const data = [
  { month: 'Jan', Environment: 78, Social: 72, Governance: 82, Overall: 77 },
  { month: 'Feb', Environment: 80, Social: 74, Governance: 83, Overall: 79 },
  { month: 'Mar', Environment: 82, Social: 76, Governance: 84, Overall: 81 },
  { month: 'Apr', Environment: 85, Social: 78, Governance: 85, Overall: 83 },
  { month: 'May', Environment: 87, Social: 80, Governance: 86, Overall: 85 },
  { month: 'Jun', Environment: 89, Social: 82, Governance: 87, Overall: 87 },
]

export function ESGScoreChart() {
  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" />
          <YAxis domain={[70, 100]} />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="Environment" stroke="#10b981" strokeWidth={2} />
          <Line type="monotone" dataKey="Social" stroke="#3b82f6" strokeWidth={2} />
          <Line type="monotone" dataKey="Governance" stroke="#8b5cf6" strokeWidth={2} />
          <Line type="monotone" dataKey="Overall" stroke="#111827" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}