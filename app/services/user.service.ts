import { supabase } from '@/lib/supabase'
import type { User } from '@supabase/supabase-js'

export interface UserProfile {
  id: string
  email?: string
  full_name?: string
  avatar_url?: string
  created_at?: string
  updated_at?: string
}

export class UserService {
  /**
   * Obtiene el perfil del usuario actual
   */
  static async getCurrentUserProfile(): Promise<UserProfile | null> {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) {
        return null
      }

      // Obtener datos adicionales del perfil si están en una tabla de perfiles
      const { data: profile, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      if (error && error.code !== 'PGRST116') {
        // PGRST116 = no rows returned, lo cual es aceptable
        console.error('Error al obtener perfil:', error)
      }

      return {
        id: user.id,
        email: user.email,
        full_name: profile?.full_name || user.user_metadata?.full_name,
        avatar_url: profile?.avatar_url || user.user_metadata?.avatar_url,
        created_at: user.created_at,
        updated_at: profile?.updated_at,
      }
    } catch (err) {
      console.error('Error al obtener perfil de usuario:', err)
      return null
    }
  }

  /**
   * Obtiene el usuario actual desde Supabase Auth
   */
  static async getCurrentUser(): Promise<User | null> {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      return user
    } catch {
      return null
    }
  }

  /**
   * Actualiza el perfil del usuario
   */
  static async updateProfile(userId: string, updates: Partial<UserProfile>): Promise<{ error: Error | null }> {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          ...updates,
          updated_at: new Date().toISOString(),
        })
        .eq('id', userId)

      if (error) {
        return { error: new Error(error.message) }
      }

      return { error: null }
    } catch (err) {
      return {
        error: err instanceof Error ? err : new Error('Error desconocido al actualizar perfil'),
      }
    }
  }

  /**
   * Crea un perfil para el usuario
   */
  static async createProfile(userId: string, profileData: Partial<UserProfile>): Promise<{ error: Error | null }> {
    try {
      const { error } = await supabase
        .from('profiles')
        .insert({
          id: userId,
          ...profileData,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })

      if (error) {
        return { error: new Error(error.message) }
      }

      return { error: null }
    } catch (err) {
      return {
        error: err instanceof Error ? err : new Error('Error desconocido al crear perfil'),
      }
    }
  }
}



