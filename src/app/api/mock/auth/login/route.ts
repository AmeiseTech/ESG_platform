// app/api/mock/auth/login/route.ts
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // Mock authentication with all roles
    const users = [
      {
        email: "admin@company.com",
        password: "demo123",
        user: {
          id: "1",
          email: "admin@company.com",
          name: "ESG Admin User",
          roles: ["esg_admin"],
          tenant_id: "company",
          permissions: ["all"]
        }
      },
      {
        email: "clientadmin@company.com",
        password: "demo123",
        user: {
          id: "2",
          email: "clientadmin@company.com",
          name: "Client Admin User",
          roles: ["client_admin"],
          tenant_id: "client_tenant",
          permissions: ["manage_users", "view_reports", "submit_data"]
        }
      },
      {
        email: "clientuser@company.com",
        password: "demo123",
        user: {
          id: "3",
          email: "clientuser@company.com",
          name: "Client User",
          roles: ["client_user"],
          tenant_id: "client_tenant",
          permissions: ["view_reports", "submit_data"]
        }
      },
      {
        email: "auditor@company.com",
        password: "demo123",
        user: {
          id: "4",
          email: "auditor@company.com",
          name: "Auditor User",
          roles: ["auditor"],
          tenant_id: "auditor_firm",
          permissions: ["view_all", "audit_data", "generate_reports"]
        }
      }
    ]

    const userData = users.find(u => u.email === email && u.password === password)

    if (userData) {
      return NextResponse.json({
        token: "mock-jwt-token-" + Date.now(),
        user: userData.user,
      })
    }

    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}