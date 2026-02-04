"use client"

import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface KPIWidgetProps {
  title: string
  value: string
  change?: string
  trend?: 'up' | 'down' | 'neutral'
  description?: string
  unit?: string
  color?: string
}

export function KPIWidget({ 
  title, 
  value, 
  change, 
  trend, 
  description, 
  unit,
  color = 'green'
}: KPIWidgetProps) {
  
  // Safely handle trend icon
  const getTrendIcon = () => {
    switch(trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4" />
      case 'down':
        return <TrendingDown className="w-4 h-4" />
      default:
        return <Minus className="w-4 h-4" />
    }
  }

  // Safely handle color classes
  const getColorClasses = (colorType: string) => {
    const colorMap: Record<string, string> = {
      green: 'bg-green-100 text-green-600',
      blue: 'bg-blue-100 text-blue-600',
      purple: 'bg-purple-100 text-purple-600',
      red: 'bg-red-100 text-red-600',
      gray: 'bg-gray-100 text-gray-600'
    }
    return colorMap[colorType] || colorMap.green
  }

  // Get icon based on title
  const getIconForTitle = () => {
    const iconMap: Record<string, string> = {
      '📊': 'Chart',
      '✓': 'Check',
      '⚠️': 'Alert',
      '📁': 'Folder'
    }
    return iconMap['📊'] || 'Chart' // Default icon
  }

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-sm transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-2">{title}</p>
          <div className="flex items-baseline space-x-2">
            <p className="text-3xl font-bold text-gray-900">{value}</p>
            {unit && <span className="text-sm text-gray-500">{unit}</span>}
          </div>
          {description && <p className="text-sm text-gray-500 mt-2">{description}</p>}
        </div>
        <div className={`p-3 rounded-lg ${getColorClasses(color)}`}>
          {/* Simple icon representation */}
          <span className="text-lg">{getIconForTitle() === 'Chart' ? '📊' : 
                                     getIconForTitle() === 'Check' ? '✓' : 
                                     getIconForTitle() === 'Alert' ? '⚠️' : '📁'}</span>
        </div>
      </div>
      
      {change && trend && (
        <div className="flex items-center mt-4">
          <div className={`inline-flex items-center px-2 py-1 rounded ${
            trend === 'up' ? 'bg-green-100 text-green-700' :
            trend === 'down' ? 'bg-red-100 text-red-700' :
            'bg-gray-100 text-gray-700'
          }`}>
            {getTrendIcon()}
            <span className="ml-1 text-sm font-medium">{change}</span>
          </div>
          <span className="text-sm text-gray-500 ml-2">vs last month</span>
        </div>
      )}
    </div>
  )
}