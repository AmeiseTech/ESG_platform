"use client"

import { useState } from "react"
import { 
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
  Bell,
  HelpCircle
} from "lucide-react"
import { KPIWidget } from "@/components/kpi-widget"
import { TasksList } from "@/components/tasks-list"
import { ComplianceChart } from "@/components/compliance-chart"
import { ESGScoreChart } from "@/components/esg-score-chart"
import { PeerBenchmarking } from "@/components/peer-benchmarking"
import { DataStatusGrid } from "@/components/data-status-grid"
import { RecentActivity } from "@/components/recent-activity"
import { QuickActions } from "@/components/quick-actions"
interface ClientAdminDashboardProps {
  user: any
}

export default function ClientAdminDashboard({ user }: ClientAdminDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const [timeRange, setTimeRange] = useState("ytd")

  const tabs = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "performance", label: "Performance", icon: TrendingUp },
    { id: "reporting", label: "Reporting", icon: FileText },
    { id: "stakeholders", label: "Stakeholders", icon: Users },
    { id: "data", label: "Data Management", icon: Settings }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation Bar */}
      {/* <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-green-600 rounded-lg"></div>
            <h1 className="text-xl font-semibold text-gray-900">ESG<span className="text-green-600">Pro</span></h1>
          </div>
          
          <div className="hidden lg:flex items-center space-x-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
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
        </div>

        <div className="flex items-center space-x-4">
          <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg relative">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          
          <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
            <HelpCircle className="w-5 h-5" />
          </button>
          
          <div className="flex items-center space-x-3 px-3 py-2 bg-gray-100 rounded-lg">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-green-600 font-semibold">CA</span>
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-medium">Client Admin</p>
              <p className="text-xs text-gray-500">Global Corp Inc.</p>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </div>
        </div>
      </header> */}

      {/* Mobile Navigation */}
      <div className="lg:hidden border-b border-gray-200 px-6 py-3 overflow-x-auto">
        <div className="flex space-x-4 min-w-max">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-2 text-sm font-medium whitespace-nowrap ${
                activeTab === tab.id 
                  ? "text-green-700 border-b-2 border-green-700" 
                  : "text-gray-600"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Dashboard Header with Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-4 sm:space-y-0">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Welcome, {user.name}</h1>
            <p className="text-gray-600">Global Corporation Inc. • Last updated: Today, 10:30 AM</p>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 bg-white border border-gray-300 rounded-lg px-3 py-2">
              <Calendar className="w-4 h-4 text-gray-500" />
              <select 
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="bg-transparent text-sm outline-none"
              >
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="quarter">This Quarter</option>
                <option value="ytd">Year to Date</option>
              </select>
            </div>
            
            <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              <Download className="w-4 h-4" />
              <span>Export Report</span>
            </button>
            
            <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Share2 className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Executive Summary Panel */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPIWidget 
            title="Overall ESG Score" 
            value="87.2" 
            change="+5.2%" 
            trend="up" 
            icon={TrendingUp}
            description="Target: 90"
            color="green"
          />
          
          <KPIWidget 
            title="Carbon Footprint" 
            value="124,560" 
            unit="tCO₂e"
            change="-8.3%" 
            trend="down" 
            icon={TrendingUp}
            description="YTD reduction"
            color="blue"
          />
          
          <KPIWidget 
            title="Data Completeness" 
            value="92%" 
            change="+15%" 
            trend="up" 
            icon={CheckCircle}
            description="Environmental: 98%"
            color="purple"
          />
          
          <KPIWidget 
            title="High Priority Issues" 
            value="3" 
            change="+1" 
            trend="up" 
            icon={AlertTriangle}
            description="Requires attention"
            color="red"
          />
        </div>

        {/* Main Dashboard Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Performance Overview */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900">ESG Performance Overview</h2>
                <div className="flex items-center space-x-2">
                  <button className="text-sm text-gray-600 hover:text-gray-900">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="text-sm text-gray-600 hover:text-gray-900">
                    <Filter className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <ESGScoreChart />
            </div>

            {/* Data Status Grid */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900">Data Collection Status</h2>
                <button className="text-sm text-green-600 hover:text-green-700 font-medium">
                  View Details →
                </button>
              </div>
              <DataStatusGrid />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Tasks List */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900">Priority Tasks</h2>
                <span className="text-sm text-gray-500">3 of 12 pending</span>
              </div>
              <TasksList />
            </div>

            {/* Quick Actions */}
            <QuickActions />

            {/* Recent Activity */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
                <button className="text-sm text-green-600 hover:text-green-700 font-medium">
                  See All →
                </button>
              </div>
              <RecentActivity />
            </div>
          </div>
        </div>

        {/* Bottom Section - Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Peer Benchmarking */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Peer Benchmarking</h2>
              <select className="text-sm border border-gray-300 rounded-lg px-3 py-1">
                <option>Industry Average</option>
                <option>Top Performers</option>
                <option>Regional Comparison</option>
              </select>
            </div>
            <PeerBenchmarking />
          </div>

          {/* Compliance Status */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Compliance Status</h2>
              <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                4 of 6 Complete
              </span>
            </div>
            <ComplianceChart />
          </div>
        </div>

        {/* Alert Panel */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-amber-900">Attention Required</h3>
              <p className="text-amber-800 text-sm mt-1">
                • Q3 Environmental data submission due in 3 days<br />
                • 2 stakeholder engagement surveys are pending review<br />
                • SASB framework alignment needs verification
              </p>
              <button className="mt-3 text-sm font-medium text-amber-700 hover:text-amber-800">
                Review Issues →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}