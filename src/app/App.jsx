import AppRouter from '@app/router'
import { AuthProvider } from '@app/providers/AuthProvider'

export default function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-white">
        <AppRouter />
      </div>
    </AuthProvider>
  )
}
