// components/Unauthorized.tsx
export default function Unauthorized() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
        <p className="text-muted-foreground mb-6">
          You don't have permission to access this page.
        </p>
        <button
          onClick={() => window.location.href = '/login'}
          className="bg-primary text-primary-foreground px-6 py-2 rounded-md"
        >
          Go to Login
        </button>
      </div>
    </div>
  )
}