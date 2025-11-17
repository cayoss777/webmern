import { createClient as createSupabaseClient } from '@supabase/supabase-js'
import type { User, Session } from '@supabase/supabase-js'

// Crear cliente de Supabase directamente en el servicio para evitar problemas de importación
// Nota: Para componentes del cliente, usa createClient de app/lib/supabase-client.ts
const getSupabaseClient = () => {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
  
  if (!supabaseUrl || !supabaseAnonKey || supabaseUrl.includes('placeholder')) {
    return createSupabaseClient(
      'https://placeholder.supabase.co',
      'placeholder-key'
    )
  }
  
  return createSupabaseClient(supabaseUrl, supabaseAnonKey)
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface AuthResponse {
  user: User | null
  session: Session | null
  error: Error | null
}

export class AuthService {
  /**
   * Inicia sesión con email y contraseña
   */
  static async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      // Verificar que las credenciales estén configuradas
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

      if (!supabaseUrl || !supabaseKey || supabaseUrl.includes('placeholder')) {
        return {
          user: null,
          session: null,
          error: new Error('Configuración de Supabase no encontrada. Por favor, configura NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY en .env.local'),
        }
      }

      // Validar formato de email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(credentials.email)) {
        return {
          user: null,
          session: null,
          error: new Error('Por favor, ingresa un email válido'),
        }
      }

      const supabase = getSupabaseClient()
      const { data, error } = await supabase.auth.signInWithPassword({
        email: credentials.email.trim().toLowerCase(),
        password: credentials.password,
      })

      if (error) {
        // Mensajes de error más amigables
        let errorMessage = error.message
        if (error.message.includes('Invalid login credentials') || error.message.includes('invalid_credentials')) {
          errorMessage = 'Email o contraseña incorrectos'
        } else if (error.message.includes('Email not confirmed') || error.message.includes('email_not_confirmed')) {
          errorMessage = 'Por favor, verifica tu email antes de iniciar sesión'
        } else if (error.message.includes('Too many requests')) {
          errorMessage = 'Demasiados intentos. Por favor, espera un momento e intenta de nuevo'
        }
        
        return {
          user: null,
          session: null,
          error: new Error(errorMessage),
        }
      }

      if (!data.user || !data.session) {
        return {
          user: null,
          session: null,
          error: new Error('No se pudo iniciar sesión. Por favor, intenta de nuevo.'),
        }
      }

      return {
        user: data.user,
        session: data.session,
        error: null,
      }
    } catch (err) {
      return {
        user: null,
        session: null,
        error: err instanceof Error ? err : new Error('Error desconocido al iniciar sesión'),
      }
    }
  }

  /**
   * Cierra la sesión actual
   */
  static async logout(): Promise<{ error: Error | null }> {
    try {
      const supabase = getSupabaseClient()
      const { error } = await supabase.auth.signOut()
      return { error: error ? new Error(error.message) : null }
    } catch (err) {
      return {
        error: err instanceof Error ? err : new Error('Error desconocido al cerrar sesión'),
      }
    }
  }

  /**
   * Obtiene la sesión actual
   */
  static async getSession(): Promise<Session | null> {
    try {
      const supabase = getSupabaseClient()
      const { data } = await supabase.auth.getSession()
      return data.session
    } catch {
      return null
    }
  }

  /**
   * Obtiene el usuario actual
   */
  static async getCurrentUser(): Promise<User | null> {
    try {
      const supabase = getSupabaseClient()
      const { data } = await supabase.auth.getUser()
      return data.user
    } catch {
      return null
    }
  }

  /**
   * Escucha cambios en el estado de autenticación
   */
  static onAuthStateChange(callback: (event: string, session: Session | null) => void) {
    const supabase = getSupabaseClient()
    return supabase.auth.onAuthStateChange((event, session) => {
      callback(event, session)
    })
  }
}

