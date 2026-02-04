"use client"

import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts'

const data = [
  { category: 'Carbon Emissions', yourCompany: 85, industryAvg: 65, topPerformer: 95 },
  { category: 'Energy Use', yourCompany: 78, industryAvg: 70, topPerformer: 92 },
  { category: 'Water Management', yourCompany: 92, industryAvg: 68, topPerformer: 96 },
  { category: 'Diversity & Inclusion', yourCompany: 82, industryAvg: 72, topPerformer: 90 },
  { category: 'Community Impact', yourCompany: 88, industryAvg: 75, topPerformer: 94 },
  { category: 'Board Diversity', yourCompany: 90, industryAvg: 80, topPerformer: 98 },
  { category: 'Data Transparency', yourCompany: 85, industryAvg: 62, topPerformer: 96 },
]

export function PeerBenchmarking() {
  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid />
          <PolarAngleAxis dataKey="category" />
          <PolarRadiusAxis angle={30} domain={[0, 100]} />
          <Radar name="Your Company" dataKey="yourCompany" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
          <Radar name="Industry Avg" dataKey="industryAvg" stroke="#6b7280" fill="#6b7280" fillOpacity={0.6} />
          <Radar name="Top Performer" dataKey="topPerformer" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}