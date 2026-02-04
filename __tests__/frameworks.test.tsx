import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import { FrameworksContent } from "@/components/frameworks-content"

describe("Framework Management", () => {
  it("should display list of frameworks", () => {
    render(<FrameworksContent />)
    expect(screen.getByText(/GRI/)).toBeInTheDocument()
    expect(screen.getByText(/SASB/)).toBeInTheDocument()
    expect(screen.getByText(/TCFD/)).toBeInTheDocument()
  })

  it("should filter frameworks by search", async () => {
    render(<FrameworksContent />)
    const searchInput = screen.getByPlaceholderText(/search/i)
    fireEvent.change(searchInput, { target: { value: "GRI" } })
    await waitFor(() => {
      expect(screen.getByText(/GRI/)).toBeInTheDocument()
      expect(screen.queryByText(/SASB/)).not.toBeInTheDocument()
    })
  })

  it("should open add framework dialog", async () => {
    render(<FrameworksContent />)
    const addButton = screen.getByRole("button", { name: /add framework/i })
    fireEvent.click(addButton)
    await waitFor(() => {
      expect(screen.getByText(/create new framework/i)).toBeInTheDocument()
    })
  })
})
