import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import { LoginForm } from "@/components/login-form"

describe("Authentication", () => {
  it("should render login form", () => {
    render(<LoginForm />)
    expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/password/i)).toBeInTheDocument()
  })

  it("should validate email format", async () => {
    render(<LoginForm />)
    const emailInput = screen.getByPlaceholderText(/email/i)
    fireEvent.change(emailInput, { target: { value: "invalid-email" } })
    fireEvent.blur(emailInput)
    await waitFor(() => {
      expect(screen.getByText(/invalid email/i)).toBeInTheDocument()
    })
  })

  it("should require password", async () => {
    render(<LoginForm />)
    const submitButton = screen.getByRole("button", { name: /sign in/i })
    fireEvent.click(submitButton)
    await waitFor(() => {
      expect(screen.getByText(/password is required/i)).toBeInTheDocument()
    })
  })

  it("should handle successful login", async () => {
    render(<LoginForm />)
    const emailInput = screen.getByPlaceholderText(/email/i)
    const passwordInput = screen.getByPlaceholderText(/password/i)
    const submitButton = screen.getByRole("button", { name: /sign in/i })

    fireEvent.change(emailInput, { target: { value: "admin@company.com" } })
    fireEvent.change(passwordInput, { target: { value: "demo123" } })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(localStorage.getItem("auth_token")).toBeTruthy()
    })
  })
})
