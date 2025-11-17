# Autenticación con Supabase

Este proyecto utiliza Supabase para la autenticación de usuarios. La implementación incluye:

## Configuración

1. Crea un archivo `.env.local` en la raíz del proyecto con las siguientes variables:

```env
NEXT_PUBLIC_SUPABASE_URL=tu-url-de-supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-clave-anon-de-supabase
```

2. Obtén estos valores desde tu proyecto en [Supabase Dashboard](https://supabase.com/dashboard):
   - Ve a Settings > API
   - Copia la URL del proyecto y la clave `anon` public

## Estructura de Autenticación

### Servicios

- **`app/services/auth.service.ts`**: Servicio principal de autenticación
  - `login()`: Inicia sesión con email y contraseña
  - `logout()`: Cierra la sesión actual
  - `getSession()`: Obtiene la sesión actual
  - `getCurrentUser()`: Obtiene el usuario actual
  - `onAuthStateChange()`: Escucha cambios en el estado de autenticación

### Cliente de Supabase

- **`app/lib/supabase-client.ts`**: Cliente para componentes del cliente
  - `createClient()`: Crea un cliente de Supabase para el navegador
  - `useUser()`: Hook para obtener el usuario actual
  - `useAuth()`: Hook completo de autenticación con métodos de utilidad

### Middleware

- **`middleware.ts`**: Protege rutas automáticamente
  - Redirige usuarios no autenticados desde rutas protegidas a `/login`
  - Redirige usuarios autenticados desde `/login` a la página principal
  - Rutas protegidas por defecto: `/dashboard`, `/profile`, `/settings`

## Uso

### Página de Login

La página de login está disponible en `/login` y utiliza:
- Validación de email
- Manejo de errores amigables
- Redirección automática después del login exitoso
- Verificación de sesión existente

### Proteger Rutas

Para proteger una ruta, simplemente agrega su path al array `protectedPaths` en `middleware.ts`:

```typescript
const protectedPaths = ['/dashboard', '/profile', '/settings', '/tu-ruta']
```

### Usar Autenticación en Componentes

```typescript
'use client'

import { useAuth } from '@/app/lib/supabase-client'

export default function MyComponent() {
  const { user, loading, isAuthenticated, signOut } = useAuth()

  if (loading) return <div>Cargando...</div>
  if (!isAuthenticated) return <div>No autenticado</div>

  return (
    <div>
      <p>Bienvenido, {user?.email}</p>
      <button onClick={signOut}>Cerrar sesión</button>
    </div>
  )
}
```

### Usar el Servicio de Autenticación

```typescript
import { AuthService } from '@/app/services/auth.service'

// Login
const response = await AuthService.login({ 
  email: 'usuario@example.com', 
  password: 'contraseña' 
})

if (response.error) {
  console.error(response.error.message)
} else {
  console.log('Login exitoso', response.user)
}

// Logout
const { error } = await AuthService.logout()

// Obtener usuario actual
const user = await AuthService.getCurrentUser()
```

## Características

- ✅ Autenticación con email y contraseña
- ✅ Manejo de sesiones con cookies
- ✅ Protección de rutas automática
- ✅ Redirección inteligente
- ✅ Mensajes de error amigables
- ✅ Validación de formularios
- ✅ Hooks personalizados para React
- ✅ TypeScript completo


