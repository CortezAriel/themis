'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useUser } from '@/lib/contexts/user-context'
import { Button } from '@/components/ui/button'


const COUNTRIES = [
  { name: 'El Salvador', flag: '🇸🇻' },
  { name: 'Guatemala', flag: '🇬🇹' },
  { name: 'Panamá', flag: '🇵🇦' },
  { name: 'Honduras', flag: '🇭🇳' },
  { name: 'México', flag: '🇲🇽' },
  { name: 'Colombia', flag: '🇨🇴' },
  { name: 'Costa Rica', flag: '🇨🇷' },
  { name: 'Nicaragua', flag: '🇳🇮' },
]

export default function ProfilePage() {
  const router = useRouter()
  const { user, isAuthenticated, logout, settings, updateSettings, updateUser, chats } = useUser()
  const [nameInput, setNameInput] = useState(user?.name || '')
  const [selectedCountry, setSelectedCountry] = useState(user?.country || '')
  const [isSaving, setIsSaving] = useState(false)

  if (!isAuthenticated) {
    router.push('/login')
    return null
  }

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  const handleSaveSettings = async () => {
    setIsSaving(true)
    if (selectedCountry !== user?.country) {
      updateUser({ country: selectedCountry as any })
    }
    await new Promise((resolve) => setTimeout(resolve, 500))
    setIsSaving(false)
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <img src="/logo.png" alt="THEMIS Logo" className="w-10 h-10 rounded-lg object-cover" />
            <div>
              <div className="font-bold text-foreground">THEMIS</div>
              <div className="text-xs text-muted-foreground">OS</div>
            </div>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="outline" size="sm">
                Panel
              </Button>
            </Link>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
            >
              Salir
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Configuración de Perfil</h1>
          <p className="text-muted-foreground">Administra tu cuenta y preferencias</p>
        </div>

        <div className="space-y-8">
          {/* Account Information */}
          <div className="p-6 border border-border rounded-lg bg-card">
            <h2 className="text-xl font-semibold text-foreground mb-6">Información de Cuenta</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Correo
                </label>
                <input
                  type="email"
                  value={user?.email || ''}
                  disabled
                  className="w-full px-4 py-2 rounded-lg border border-border bg-muted text-muted-foreground cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Nombre
                </label>
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  País
                </label>
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Selecciona un país</option>
                  {COUNTRIES.map((country) => (
                    <option key={country.name} value={country.name}>
                      {country.flag} {country.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Miembro Desde
                </label>
                <input
                  type="text"
                  value={new Date(user?.createdAt || '').toLocaleDateString('es-ES')}
                  disabled
                  className="w-full px-4 py-2 rounded-lg border border-border bg-muted text-muted-foreground cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          {/* Preferences */}
          <div className="p-6 border border-border rounded-lg bg-card">
            <h2 className="text-xl font-semibold text-foreground mb-6">Preferencias</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Tema
                </label>
                <select
                  value={settings.theme}
                  onChange={(e) =>
                    updateSettings({ theme: e.target.value as 'light' | 'dark' | 'auto' })
                  }
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="light">Claro</option>
                  <option value="dark">Oscuro</option>
                  <option value="auto">Automático</option>
                </select>
              </div>

              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-foreground">
                  Notificaciones por Correo
                </label>
                <button
                  onClick={() =>
                    updateSettings({
                      emailNotifications: !settings.emailNotifications,
                    })
                  }
                  className={`w-12 h-6 rounded-full transition-colors ${
                    settings.emailNotifications
                      ? 'bg-primary'
                      : 'bg-border'
                  }`}
                >
                  <div
                    className={`w-5 h-5 bg-white rounded-full transition-transform ${
                      settings.emailNotifications
                        ? 'translate-x-6'
                        : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>

            <Button
              onClick={handleSaveSettings}
              disabled={isSaving}
              className="w-full mt-6 bg-primary hover:bg-primary/90"
            >
              {isSaving ? 'Guardando...' : 'Guardar Preferencias'}
            </Button>
          </div>

          {/* Statistics */}
          <div className="p-6 border border-border rounded-lg bg-card">
            <h2 className="text-xl font-semibold text-foreground mb-6">Estadísticas</h2>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-background">
                <p className="text-sm text-muted-foreground">Chats Totales</p>
                <p className="text-3xl font-bold text-primary mt-2">{chats.length}</p>
              </div>
              <div className="p-4 rounded-lg bg-background">
                <p className="text-sm text-muted-foreground">Estado de Cuenta</p>
                <p className="text-xl font-bold text-accent mt-2">Activo</p>
              </div>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="p-6 border border-destructive/30 rounded-lg bg-destructive/5">
            <h2 className="text-xl font-semibold text-destructive mb-4">Zona de Peligro</h2>
            <p className="text-sm text-destructive/80 mb-4">
              Cierra sesión en tu cuenta. Puedes volver a iniciar sesión en cualquier momento.
            </p>
            <Button
              onClick={handleLogout}
              className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
            >
              Salir
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}