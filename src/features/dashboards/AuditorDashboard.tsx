// components/dashboards/AuditorDashboard.tsx
"use client"

interface AuditorDashboardProps {
  user: any
}

export default function AuditorDashboard({ user }: AuditorDashboardProps) {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Auditor Dashboard</h1>
        <p className="text-muted-foreground">Welcome, {user.name}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="font-semibold mb-2">Active Audits</h3>
          <p className="text-3xl font-bold">4</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="font-semibold mb-2">Clients</h3>
          <p className="text-3xl font-bold">8</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="font-semibold mb-2">Findings This Month</h3>
          <p className="text-3xl font-bold">12</p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="font-semibold mb-4">Audit Schedule</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 border border-border rounded">
              <div>
                <p className="font-medium">Client XYZ</p>
                <p className="text-sm text-muted-foreground">ESG Compliance Audit</p>
              </div>
              <span className="text-sm">March 18, 2024</span>
            </div>
            <div className="flex justify-between items-center p-3 border border-border rounded">
              <div>
                <p className="font-medium">Client ABC</p>
                <p className="text-sm text-muted-foreground">Environmental Audit</p>
              </div>
              <span className="text-sm">March 22, 2024</span>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="font-semibold mb-4">Audit Tools</h3>
          <div className="space-y-3">
            <button className="w-full bg-primary text-primary-foreground py-2 rounded-md">
              Start New Audit
            </button>
            <button className="w-full bg-secondary text-secondary-foreground py-2 rounded-md">
              Generate Audit Report
            </button>
            <button className="w-full bg-secondary text-secondary-foreground py-2 rounded-md">
              View Audit History
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}