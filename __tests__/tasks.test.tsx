import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import { TasksContent } from "@/features/tasks/pages/tasks-content"

describe("Task Management", () => {
  it("should display task list", () => {
    render(<TasksContent />)
    expect(screen.getByText(/tasks/i)).toBeInTheDocument()
  })

  it("should filter tasks by status", async () => {
    render(<TasksContent />)
    const statusFilter = screen.getByRole("button", { name: /status/i })
    fireEvent.click(statusFilter)
    const completedOption = screen.getByText(/completed/i)
    fireEvent.click(completedOption)
    await waitFor(() => {
      expect(screen.getByText(/completed/i)).toBeInTheDocument()
    })
  })

  it("should create new task", async () => {
    render(<TasksContent />)
    const addButton = screen.getByRole("button", { name: /add task/i })
    fireEvent.click(addButton)
    await waitFor(() => {
      expect(screen.getByText(/create new task/i)).toBeInTheDocument()
    })
  })
})
