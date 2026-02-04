// components/RoleBasedDashboard.tsx
"use client"

import { useEffect, useState } from "react"
import ESGAdminDashboard from "../features/dashboards/ESGAdminDashboard"
import ClientAdminDashboard from "../features/dashboards/ClientAdminDashboard"
import AuditorDashboard from "../features/dashboards/AuditorDashboard"
import Unauthorized from "../components/Unauthorized"

interface User {
  id: string
  email: string
  name: string
  roles: string[]
  tenant_id: string
  permissions?: string[]
}

export function RoleBasedDashboard() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
    }
    setLoading(false)
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    )
  }

  if (!user) {
    return <Unauthorized />
  }

  // Check roles and render appropriate dashboard
  if (user.roles.includes("esg_admin")) {
    return <ESGAdminDashboard user={user} />
  }

  if (user.roles.includes("client_admin")) {
    return <ClientAdminDashboard user={user} />
  }


  if (user.roles.includes("auditor")) {
    return <AuditorDashboard user={user} />
  }

  return <Unauthorized />
}