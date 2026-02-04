// app/features/workflow/components/connection-helper.tsx
"use client"

import { Link, X } from "lucide-react"

interface ConnectionHelperProps {
  isConnecting: boolean
  connectingFrom: string | null
  steps: Array<{id: string, title: string}>
  onCancel: () => void
  onComplete: (toId: string) => void
}

export function ConnectionHelper({
  isConnecting,
  connectingFrom,
  steps,
  onCancel,
  onComplete
}: ConnectionHelperProps) {
  if (!isConnecting || !connectingFrom) return null

  const fromStep = steps.find(s => s.id === connectingFrom)

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-4 rounded-xl shadow-xl">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <Link className="w-5 h-5" />
            <div>
              <p className="font-semibold">Connecting Step</p>
              <p className="text-sm opacity-90">
                From: <span className="font-medium">{fromStep?.title}</span>
              </p>
            </div>
          </div>

          <div className="flex gap-2 ml-4">
            {steps
              .filter(step => step.id !== connectingFrom)
              .slice(0, 3)
              .map(step => (
                <button
                  key={step.id}
                  onClick={() => onComplete(step.id)}
                  className="px-3 py-1 bg-white/20 hover:bg-white/30 rounded text-sm transition-colors"
                >
                  Connect to: {step.title}
                </button>
              ))}
          </div>

          <button
            onClick={onCancel}
            className="ml-4 p-2 hover:bg-white/20 rounded-full transition-colors"
            title="Cancel connection"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}