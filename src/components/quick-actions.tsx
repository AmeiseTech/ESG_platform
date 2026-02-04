import { Download, Share2, Settings, FileText, Users, Bell } from 'lucide-react'

const actions = [
  { icon: Download, label: 'Export Report', color: 'bg-blue-100 text-blue-600' },
  { icon: Share2, label: 'Share Dashboard', color: 'bg-green-100 text-green-600' },
  { icon: FileText, label: 'Generate Report', color: 'bg-purple-100 text-purple-600' },
  { icon: Users, label: 'Manage Team', color: 'bg-amber-100 text-amber-600' },
  { icon: Bell, label: 'Set Alerts', color: 'bg-cyan-100 text-cyan-600' },
  { icon: Settings, label: 'Settings', color: 'bg-gray-100 text-gray-600' },
]

export function QuickActions() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {actions.map((action) => (
          <button
            key={action.label}
            className="flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-colors"
          >
            <div className={`p-3 rounded-lg ${action.color} mb-2`}>
              <action.icon className="w-5 h-5" />
            </div>
            <span className="text-sm font-medium text-gray-700">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}