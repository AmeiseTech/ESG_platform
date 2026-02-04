import { type NextRequest, NextResponse } from "next/server"

const mockUsers = [
  {
    id: "user-1",
    name: "Admin User",
    email: "admin@company.com",
    password: "demo123",
    roles: ["esg_admin"],
    tenant_id: "tenant-1",
  },
  {
    id: "user-2",
    name: "Client Admin",
    email: "client@company.com",
    password: "demo123",
    roles: ["client_admin"],
    tenant_id: "tenant-1",
  },
  {
    id: "user-3",
    name: "Client User",
    email: "user@company.com",
    password: "demo123",
    roles: ["client_user"],
    tenant_id: "tenant-1",
  },
]

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    const user = mockUsers.find((u) => u.email === email && u.password === password)

    if (!user) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    const token = Buffer.from(`${user.id}:${Date.now()}`).toString("base64")

    return NextResponse.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        roles: user.roles,
        tenant_id: user.tenant_id,
      },
    })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
