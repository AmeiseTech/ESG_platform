// -> Rules for types.ts 
// ------------------------
    // No React
    // No API logic
    // Pure TypeScript
    // Mirrors backend DTOs
// ------------------------
// If backend changes → this file changes first.


export interface Framework {
  id: string
  name: string
  version: string
  questionCount: number
  createdAt: string
}

export interface ImportFrameworkPreview {
  code: string
  text: string
  type: 'text' | 'number' | 'select'
  options?: string[]
}