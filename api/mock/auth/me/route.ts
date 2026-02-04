import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const token = request.headers.get("authorization")?.replace("Bearer ", "")

  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  // Mock user data
  return NextResponse.json({
    id: "user-1",
    name: "Admin User",
    email: "admin@company.com",
    roles: ["esg_admin"],
    tenant_id: "tenant-1",
  })
}
