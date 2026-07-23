'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useUser } from '@/lib/contexts/user-context'
import { Button } from '@/components/ui/button'
import {
  FileText,
  Briefcase,
  DollarSign,
  Scale,
  ArrowRight,
  Plus,
} from 'lucide-react'

const LEGAL_MODULES = [
  {
    id: 'general',
    label: 'Asistente General',
    description: 'Orientación legal general, contratos y derecho comercial',
    icon: FileText,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'commercial',
    label: 'Mercantil',
    description: 'Transacciones comerciales y acuerdos mercantiles',
    icon: DollarSign,
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 'tax',
    label: 'Tributario',
    description: 'Estrategias fiscales y orientación de cumplimiento',
    icon: Briefcase,
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: 'arbitration',
    label: 'Arbitraje',
    description: 'Resolución de conflictos y procedimientos arbitrales',
    icon: Scale,
    color: 'from-orange-500 to-red-500',
  },
]

export default function DashboardPage() {
  const router = useRouter()
  const { user, isAuthenticated, chats } = useUser()

  if (!isAuthenticated) {
    router.push('/login')
    return null
  }

  const recentChats = chats.sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime()).slice(0, 5)

  return (
    <div className="flex flex-col md:flex-row h-screen bg-background">
      {/* Sidebar - Hidden on mobile by default */}
      <div className="hidden md:flex md:w-64 border-b md:border-r border-border bg-card p-4 md:p-6 flex-col">
        <Link href="/dashboard" className="flex items-center gap-2 mb-6 md:mb-8">
          <img src="/logo.png" alt="THEMIS Logo" className="w-10 h-10 rounded-lg object-cover" />
          <div>
            <div className="font-bold text-foreground text-sm">THEMIS</div>
            <div className="text-xs text-muted-foreground">OS</div>
          </div>
        </Link>

        <Button asChild className="w-full h-10 md:h-12 px-4 md:px-6 py-2 md:py-3 mb-6 md:mb-8 rounded-lg bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 text-white font-medium flex items-center justify-center gap-2 text-sm">
          <Link href="/chat/general" className="flex items-center justify-center gap-2 w-full">
            <Plus className="w-4 h-4" />
            <span>Nuevo Chat</span>
          </Link>
        </Button>

        <div className="space-y-2 flex-1 overflow-y-auto">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase">Recientes</h3>
          {recentChats.length > 0 ? (
            <div className="space-y-1">
              {recentChats.map((chat) => (
                <Link
                  key={chat.id}
                  href={`/chat/${chat.module}?id=${chat.id}`}
                  className="block px-3 py-2 rounded text-xs md:text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition-colors truncate"
                >
                  {chat.title || 'Sin título'}
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-xs text-muted-foreground py-2">Sin chats aún</p>
          )}
        </div>

        <div className="mt-auto pt-4 md:pt-6 border-t border-border">
          <Link href="/profile">
            <Button variant="ghost" className="w-full justify-start text-xs md:text-sm">
              {user?.name}
            </Button>
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto w-full">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-6 md:py-12">
          {/* Welcome Section */}
          <div className="mb-8 md:mb-12">
            <h1 className="text-2xl md:text-4xl font-bold text-foreground mb-2">
              Bienvenido, {user?.name?.split(' ')[0]}
            </h1>
            <p className="text-xs md:text-base text-muted-foreground">
              Inicia una conversación con THEMIS
            </p>
          </div>

          {/* Legal Modules Grid */}
          <div className="mb-8 md:mb-12">
            <h2 className="text-lg md:text-2xl font-bold text-foreground mb-4 md:mb-6">Áreas de Práctica Legal</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
              {LEGAL_MODULES.map((module) => {
                const Icon = module.icon
                return (
                  <Link
                    key={module.id}
                    href={`/chat/${module.id}`}
                    className="group p-4 md:p-6 rounded-lg border border-border bg-card hover:border-primary/50 hover:shadow-lg transition-all duration-200"
                  >
                    <div className="flex items-start justify-between mb-3 md:mb-4">
                      <div className={`w-10 h-10 md:w-12 md:h-12 rounded-lg bg-gradient-to-br ${module.color} flex items-center justify-center`}>
                        <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                      </div>
                      <ArrowRight className="w-4 h-4 md:w-5 md:h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <h3 className="text-base md:text-lg font-semibold text-foreground mb-1 md:mb-2">
                      {module.label}
                    </h3>
                    <p className="text-xs md:text-sm text-muted-foreground line-clamp-2">
                      {module.description}
                    </p>
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Recent Chats */}
          {recentChats.length > 0 && (
            <div>
              <h2 className="text-lg md:text-2xl font-bold text-foreground mb-4 md:mb-6">Conversaciones Recientes</h2>
              <div className="space-y-2 md:space-y-3">
                {recentChats.map((chat) => {
                  const Module = LEGAL_MODULES.find((m) => m.id === chat.module)
                  const Icon = Module?.icon
                  return (
                    <Link
                      key={chat.id}
                      href={`/chat/${chat.module}?id=${chat.id}`}
                      className="group flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-lg border border-border bg-card hover:border-primary/50 transition-colors"
                    >
                      {Icon && (
                        <div className={`w-8 h-8 md:w-10 md:h-10 rounded-lg bg-gradient-to-br ${Module?.color} flex items-center justify-center flex-shrink-0`}>
                          <Icon className="w-4 h-4 md:w-5 md:h-5 text-white" />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground text-xs md:text-base truncate">
                          {chat.title || 'Sin título'}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {Module?.label} •{' '}
                          {chat.updatedAt.toLocaleDateString('es-ES')}
                        </p>
                      </div>
                      <ArrowRight className="w-3 h-3 md:w-4 md:h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                    </Link>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
