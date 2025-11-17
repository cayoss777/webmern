'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { AuthService } from '../services/auth.service'
import LoginForm from './components/LoginForm'

export default function LoginPage() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [checkingSession, setCheckingSession] = useState(true)
  const router = useRouter()

  // Verificar si el usuario ya está autenticado
  useEffect(() => {
    const checkSession = async () => {
      try {
        const session = await AuthService.getSession()
        if (session) {
          router.push('/')
          router.refresh()
        }
      } catch (err) {
        // No hay sesión, continuar con el login
      } finally {
        setCheckingSession(false)
      }
    }

    checkSession()
  }, [router])

  const handleLogin = async (email: string, password: string) => {
    setLoading(true)
    setError(null)

    try {
      const response = await AuthService.login({ email, password })

      if (response.error) {
        setError(response.error.message)
        setLoading(false)
        return
      }

      if (response.user && response.session) {
        // Login exitoso - redirigir a la página principal
        router.push('/')
        router.refresh()
      } else {
        setError('Error al iniciar sesión. Por favor, intenta de nuevo.')
        setLoading(false)
      }
    } catch (err) {
      setError('Error inesperado. Por favor, intenta de nuevo.')
      setLoading(false)
    }
  }

  if (checkingSession) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-900">
        <div className="text-zinc-400">Verificando sesión...</div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-900 px-4">
      <div className="w-full max-w-md">
        <div className="rounded-lg bg-zinc-800/50 backdrop-blur-sm p-8 shadow-2xl">
          {/* Ícono circular con cámara */}
          <div className="mb-8 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-zinc-600 bg-zinc-800/50">
              <svg
                className="h-8 w-8 text-zinc-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
          </div>
          <LoginForm onSubmit={handleLogin} loading={loading} error={error} />
        </div>
      </div>
    </div>
  )
}

