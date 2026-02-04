"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  FileText,
  Workflow,
  CheckSquare,
  ClipboardList,
  BarChart3,
  Users,
  Settings,
  ChevronRight,
} from "lucide-react"

interface User {
  id: string
  name: string
  email: string
  roles: string[]
  tenant_id: string
}

interface SideNavProps {
  open: boolean
  onToggle: () => void
  user: User
}

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/frameworks", label: "Frameworks", icon: FileText },
  { href: "/workflow/list", label: "Workflow Builder", icon: Workflow },
  { href: "/tasks", label: "My Tasks", icon: CheckSquare },
  { href: "/reviews", label: "Reviews", icon: ClipboardList },
  { href: "/reports", label: "Reports", icon: BarChart3 },
  { href: "/auditor", label: "Auditor", icon: Users },
  { href: "/settings", label: "Settings", icon: Settings },
]

export function SideNav({ open, user }: SideNavProps) {
  const pathname = usePathname()

  return (
    <aside
      className={`${
        open ? "w-64" : "w-20"
      } bg-card border-r border-border transition-all duration-300 flex flex-col overflow-hidden`}
    >
      <div className="p-4.5 border-b border-border">
        <div className="flex items-center space-x-2">
          {/* <span className="text-primary-foreground font-bold text-lg">ESG</span> */}
          <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">E</span>
          </div>
          <h1 className="text-xl font-semibold text-gray-900 hidden md:block">
            ESG<span className="text-green-600">Pro</span>
          </h1>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname.startsWith(item.href)

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${
                isActive
                  ? "bg-primary/20 text-primary"
                  : "text-muted-foreground hover:bg-muted/20 hover:text-foreground"
              }`}
              title={item.label}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {open && <span className="text-sm font-medium">{item.label}</span>}
              {open && isActive && <ChevronRight className="w-4 h-4 ml-auto" />}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <div className={`text-xs text-muted-foreground ${!open && "text-center"}`}>
          {open ? `Tenant: ${user.tenant_id}` : "T"}
        </div>
      </div>
    </aside>
  )
}
