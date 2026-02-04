"use client"

import { useRouter } from "next/navigation"
import { 
  Menu, 
  LogOut, 
  Bell,
  BarChart3, 
  Users, 
  FileText, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Download, 
  Settings,
  Eye,
  Share2,
  Calendar,
  Filter,
  Search,
  ChevronDown,
  HelpCircle,
  User,
  Moon,
  Globe,
  Settings as SettingsIcon
} from "lucide-react"
import { useState } from "react"

interface User {
  id: string
  name: string
  email: string
  roles: string[]
  tenant_id: string
}

interface TopNavProps {
  user: User
  onMenuClick: () => void
  activeTab?: string
  onTabChange?: (tabId: string) => void
}

export function TopNav({ user, onMenuClick, activeTab = "overview", onTabChange }: TopNavProps) {
  const router = useRouter()
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [language, setLanguage] = useState("English")

  const tabs = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "performance", label: "Performance", icon: TrendingUp },
    { id: "reporting", label: "Reporting", icon: FileText },
    { id: "stakeholders", label: "Stakeholders", icon: Users },
    { id: "data", label: "Data Management", icon: Settings }
  ]

  const handleLogout = () => {
    localStorage.removeItem("auth_token")
    localStorage.removeItem("user")
    router.push("/login")
  }

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      {/* Left Section - Menu & Branding */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="p-2 hover:bg-gray-100 rounded-md transition-colors"
          aria-label="Toggle menu"
        >
          <Menu className="w-5 h-5 text-gray-700" />
        </button>
        
      </div>

      {/* Center Section - Navigation Tabs */}
      <div className="hidden lg:flex items-center space-x-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange?.(tab.id)}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
              activeTab === tab.id 
                ? "bg-green-50 text-green-700" 
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Right Section - User Controls */}
      <div className="flex items-center space-x-4">
        <button 
          className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg relative"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        
        <button 
          className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
          aria-label="Help"
        >
          <HelpCircle className="w-5 h-5" />
        </button>
        
        {/* User Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
            className="flex items-center space-x-3 px-3 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-green-600 font-semibold text-sm">
                {user.name?.charAt(0).toUpperCase() || 'U'}
              </span>
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium text-gray-900">{user.name || 'User'}</p>
              <p className="text-xs text-gray-500">
                {user.roles?.[0]?.replace('_', ' ') || 'Client Admin'}
              </p>
            </div>
            <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${
              isUserDropdownOpen ? 'rotate-180' : ''
            }`} />
          </button>

          {/* Dropdown Menu */}
          {isUserDropdownOpen && (
            <>
              <div 
                className="fixed inset-0 z-40"
                onClick={() => setIsUserDropdownOpen(false)}
              />
              <div className="absolute right-0 top-full mt-2 w-72 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                {/* User Info Section */}
                <div className="p-4 border-b border-gray-100">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{user.name || 'User'}</p>
                      <p className="text-sm text-gray-500">{user.email || 'user@example.com'}</p>
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <p className="text-gray-500">Role</p>
                      <p className="font-medium text-gray-900">
                        {user.roles?.map(role => role.replace('_', ' ')).join(', ') || 'Client User'}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500">Tenant</p>
                      <p className="font-medium text-gray-900">Global Corp Inc.</p>
                    </div>
                  </div>
                </div>

                {/* Preferences Section */}
                <div className="p-4 border-b border-gray-100">
                  <h3 className="text-sm font-medium text-gray-700 mb-3">Preferences</h3>
                 
                  {/* Settings Link */}
                  <button className="w-full flex items-center space-x-3 py-2 text-sm text-gray-700 hover:text-green-600 transition-colors">
                    <SettingsIcon className="w-4 h-4" />
                    <span>Account Settings</span>
                  </button>
                </div>

                {/* Logout Section */}
                <div className="p-2">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center space-x-2 px-4 py-3 text-sm text-red-600 hover:bg-red-50 rounded-md transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Log out</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  )
}