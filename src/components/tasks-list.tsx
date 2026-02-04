export function TasksList() {
  const tasks = [
    { id: 1, title: "GRI 305-1 Energy Consumption", status: "pending", dueDate: "2025-10-25" },
    { id: 2, title: "SASB Water Usage Report", status: "in-progress", dueDate: "2025-10-28" },
    { id: 3, title: "Emissions Verification", status: "pending", dueDate: "2025-11-01" },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-accent/20 text-accent"
      case "in-progress":
        return "bg-primary/20 text-primary"
      case "completed":
        return "bg-secondary/20 text-secondary"
      default:
        return "bg-muted/20 text-muted-foreground"
    }
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Recent Tasks</h3>
      <div className="space-y-3">
        {tasks.map((task) => (
          <div key={task.id} className="p-3 bg-muted/10 rounded-md border border-border/50">
            <p className="text-sm font-medium text-foreground mb-2">{task.title}</p>
            <div className="flex items-center justify-between">
              <span className={`text-xs px-2 py-1 rounded ${getStatusColor(task.status)}`}>{task.status}</span>
              <span className="text-xs text-muted-foreground">{task.dueDate}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
