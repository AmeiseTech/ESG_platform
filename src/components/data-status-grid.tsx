export function DataStatusGrid() {
  const categories = [
    { name: 'Environmental', completeness: 98, pending: 2, color: 'bg-green-500' },
    { name: 'Social', completeness: 85, pending: 8, color: 'bg-blue-500' },
    { name: 'Governance', completeness: 95, pending: 1, color: 'bg-purple-500' },
    { name: 'Supply Chain', completeness: 72, pending: 15, color: 'bg-amber-500' },
    { name: 'Stakeholder', completeness: 90, pending: 5, color: 'bg-cyan-500' },
    { name: 'Financial ESG', completeness: 96, pending: 2, color: 'bg-indigo-500' },
  ]

  return (
    <div className="space-y-4">
      {categories.map((category) => (
        <div key={category.name} className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="font-medium text-gray-700">{category.name}</span>
            <span className="text-gray-600">{category.completeness}% complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full ${category.color} transition-all duration-300`}
              style={{ width: `${category.completeness}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-500">
            <span>Last updated: Today</span>
            <span>{category.pending} items pending</span>
          </div>
        </div>
      ))}
    </div>
  )
}