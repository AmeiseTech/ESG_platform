"use client"

import { KPIWidget } from "./kpi-widget"
import { TasksList } from "./tasks-list"
import { ComplianceChart } from "./compliance-chart"

export function DashboardContent() {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Dashboard</h2>
        <p className="text-muted-foreground">Welcome back! Here's your compliance overview.</p>
      </div>

      {/* KPI Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPIWidget title="Compliance Score" value="87%" change="+5%" trend="up" icon="📊" />
        <KPIWidget title="Pending Tasks" value="12" change="-3" trend="down" icon="✓" />
        <KPIWidget title="Overdue Tasks" value="2" change="+1" trend="up" icon="⚠️" />
        <KPIWidget title="Evidence Files" value="156" change="+24" trend="up" icon="📁" />
      </div>

      {/* Charts and Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ComplianceChart />
        </div>
        <div>
          <TasksList />
        </div>
      </div>
    </div>
  )
}
