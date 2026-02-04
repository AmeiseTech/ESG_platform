import { CheckCircle, Upload, UserPlus, FileEdit, AlertCircle } from 'lucide-react'

const activities = [
  { 
    action: 'Data submission approved', 
    user: 'Sarah Chen', 
    time: '10:30 AM', 
    icon: CheckCircle,
    color: 'text-green-600',
    bgColor: 'bg-green-100'
  },
  { 
    action: 'New evidence uploaded', 
    user: 'Michael Rodriguez', 
    time: '9:45 AM', 
    icon: Upload,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100'
  },
  { 
    action: 'New team member added', 
    user: 'Alex Johnson', 
    time: 'Yesterday', 
    icon: UserPlus,
    color: 'text-purple-600',
    bgColor: 'bg-purple-100'
  },
  { 
    action: 'Report template updated', 
    user: 'You', 
    time: 'Yesterday', 
    icon: FileEdit,
    color: 'text-amber-600',
    bgColor: 'bg-amber-100'
  },
  { 
    action: 'Compliance alert raised', 
    user: 'System', 
    time: 'Oct 28', 
    icon: AlertCircle,
    color: 'text-red-600',
    bgColor: 'bg-red-100'
  },
]

export function RecentActivity() {
  return (
    <div className="space-y-4">
      {activities.map((activity) => (
        <div key={activity.action} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
          <div className={`p-2 rounded-lg ${activity.bgColor} ${activity.color}`}>
            <activity.icon className="w-4 h-4" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-900">{activity.action}</p>
            <p className="text-xs text-gray-500 mt-1">By {activity.user} • {activity.time}</p>
          </div>
        </div>
      ))}
    </div>
  )
}