import { ReactNode } from 'react'
import { AuthProvider } from '../hooks/useAuth'
import { Toaster } from '../components/ui/sonner'

interface AppProviderProps {
  children: ReactNode
}

export function AppProvider({ children }: AppProviderProps) {
  return (
    <AuthProvider>
      {children}
      <Toaster 
        position="top-right"
        expand
        richColors
        closeButton
        toastOptions={{
          style: {
            background: 'var(--color-blackwars-card-dark)',
            border: '1px solid var(--color-blackwars-border-dark)',
            color: 'white',
          },
        }}
      />
    </AuthProvider>
  )
}