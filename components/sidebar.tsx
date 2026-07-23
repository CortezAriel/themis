'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useUser } from '@/lib/contexts/user-context'
import { Button } from '@/components/ui/button'
import {
  FileText,
  Briefcase,
  DollarSign,
  Scale,
  Settings,
  LogOut,
  Plus,
  X,
  MoreVertical,
} from 'lucide-react'
import { useState } from 'react'

const LEGAL_MODULES = [
  { id: 'general', label: 'Asistente General', icon: FileText },
  { id: 'commercial', label: 'Mercantil', icon: DollarSign },
  { id: 'tax', label: 'Tributario', icon: Briefcase },
  { id: 'arbitration', label: 'Arbitraje', icon: Scale },
]

const COUNTRIES = [
  { code: 'SV', name: 'El Salvador', flag: '🇸🇻' },
  { code: 'GT', name: 'Guatemala', flag: '🇬🇹' },
  { code: 'PA', name: 'Panamá', flag: '🇵🇦' },
  { code: 'HN', name: 'Honduras', flag: '🇭🇳' },
  { code: 'MX', name: 'México', flag: '🇲🇽' },
  { code: 'CO', name: 'Colombia', flag: '🇨🇴' },
  { code: 'CR', name: 'Costa Rica', flag: '🇨🇷' },
  { code: 'NI', name: 'Nicaragua', flag: '🇳🇮' },
]

interface ChatContextMenu {
  chatId: string
  x: number
  y: number
}

export function Sidebar({ currentModule = 'general' }: { currentModule?: string }) {
  const router = useRouter()
  const { user, chats, logout, deleteChat, updateChat } = useUser()
  const [contextMenu, setContextMenu] = useState<ChatContextMenu | null>(null)
  const [renameMode, setRenameMode] = useState<string | null>(null)
  const [renamingText, setRenamingText] = useState('')

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  const handleDeleteChat = (chatId: string) => {
    deleteChat(chatId)
    setContextMenu(null)
  }

  const handleRenameChat = (chatId: string, newTitle: string) => {
    if (newTitle.trim()) {
      updateChat(chatId, { title: newTitle })
    }
    setRenameMode(null)
  }

  const currentModuleChats = chats
    .filter((chat) => chat.module === currentModule)
    .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())

  const getCurrentCountry = () => {
    if (!user?.country) return null
    const country = COUNTRIES.find((c) => c.name === user.country)
    return country
  }

  return (
    <aside className="w-64 md:w-64 border-r border-border bg-card flex flex-col h-screen">
      {/* Header */}
      <div className="p-4 md:p-5 border-b border-border">
        <Link href="/dashboard" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <img src="/logo.png" alt="THEMIS Logo" className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
          <div>
            <div className="font-bold text-foreground text-sm">THEMIS</div>
            <div className="text-xs text-muted-foreground">OS</div>
          </div>
        </Link>
      </div>

      {/* New Chat Button */}
      <div className="px-4 py-3">
        <Button 
          className="w-full gap-2 bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white rounded-lg font-medium transition-all duration-200 hover:shadow-lg text-sm" 
          asChild
        >
          <Link href="/chat/general" className="flex items-center justify-center">
            <Plus className="w-4 h-4 md:w-5 md:h-5" />
            <span className="hidden md:inline">Nuevo Chat</span>
            <span className="md:hidden">Chat</span>
          </Link>
        </Button>
      </div>

      {/* User Profile with Country */}
      {user && (
        <div className="px-4 py-3 border-b border-border">
          <div className="bg-muted/50 rounded-lg p-3">
            <div className="text-xs md:text-sm font-semibold text-foreground truncate">{user.name}</div>
            {getCurrentCountry() && (
              <div className="text-xs text-muted-foreground mt-1">
                <span className="md:inline">{getCurrentCountry()?.flag}</span>
                <span className="hidden md:inline ml-1">{getCurrentCountry()?.name}</span>
              </div>
            )}
            <div className="text-xs text-muted-foreground mt-1 hidden md:block">Premium</div>
          </div>
        </div>
      )}

      {/* Legal Modules */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-3 md:p-4 space-y-2 md:space-y-3">
          {LEGAL_MODULES.map((module) => {
            const ModuleIcon = module.icon
            const isActive = currentModule === module.id

            return (
              <Link
                key={module.id}
                href={`/chat/${module.id}`}
                className={`flex items-center gap-3 px-3 md:px-4 py-2 md:py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-primary/10 text-primary border border-primary/20'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }`}
              >
                <ModuleIcon className="w-4 h-4 flex-shrink-0" />
                <span className="text-xs md:text-sm font-medium truncate">{module.label}</span>
              </Link>
            )
          })}
        </div>

        {/* Recent Chats for Current Module */}
        {currentModuleChats.length > 0 && (
          <div className="px-3 md:px-4 py-3 border-t border-border">
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 md:mb-3">
              Recientes
            </div>
            <div className="space-y-1">
              {currentModuleChats.slice(0, 5).map((chat) => (
                <div key={chat.id} className="group relative">
                  {renameMode === chat.id ? (
                    <input
                      type="text"
                      value={renamingText}
                      onChange={(e) => setRenamingText(e.target.value)}
                      onBlur={() => handleRenameChat(chat.id, renamingText)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleRenameChat(chat.id, renamingText)
                        if (e.key === 'Escape') setRenameMode(null)
                      }}
                      autoFocus
                      className="w-full px-2 py-1.5 rounded text-xs bg-muted border border-primary/30 text-foreground"
                    />
                  ) : (
                    <>
                      <Link
                        href={`/chat/${chat.module}?id=${chat.id}`}
                        className="block px-3 py-2 rounded text-xs text-muted-foreground hover:bg-muted hover:text-foreground transition-colors truncate"
                      >
                        {chat.title || 'Sin título'}
                      </Link>
                      <button
                        onClick={(e) => {
                          e.preventDefault()
                          setContextMenu({ chatId: chat.id, x: 0, y: 0 })
                        }}
                        className="absolute right-2 top-1.5 opacity-0 group-hover:opacity-100 transition-opacity p-1"
                      >
                        <MoreVertical className="w-3 h-3 text-muted-foreground hover:text-foreground" />
                      </button>
                      {contextMenu?.chatId === chat.id && (
                        <div className="absolute right-0 top-6 bg-card border border-border rounded-lg shadow-lg z-50 py-1 w-32">
                          <button
                            onClick={() => {
                              setRenameMode(chat.id)
                              setRenamingText(chat.title || '')
                              setContextMenu(null)
                            }}
                            className="w-full px-3 py-2 text-xs text-left text-foreground hover:bg-muted transition-colors"
                          >
                            Renombrar
                          </button>
                          <button
                            onClick={() => handleDeleteChat(chat.id)}
                            className="w-full px-3 py-2 text-xs text-left text-destructive hover:bg-destructive/10 transition-colors"
                          >
                            Eliminar
                          </button>
                        </div>
                      )}
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-3 md:p-4 border-t border-border space-y-2">
        <Button variant="ghost" className="w-full justify-start gap-2 px-2 md:px-4 text-muted-foreground hover:text-foreground text-xs md:text-sm" asChild>
          <Link href="/profile">
            <Settings className="w-4 h-4" />
            <span className="hidden md:inline">Configuración</span>
            <span className="md:hidden">Config</span>
          </Link>
        </Button>
        <Button 
          variant="ghost" 
          className="w-full justify-start gap-2 px-2 md:px-4 text-destructive hover:text-destructive hover:bg-destructive/5 text-xs md:text-sm" 
          onClick={handleLogout}
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden md:inline">Salir</span>
          <span className="md:hidden">Exit</span>
        </Button>
      </div>
    </aside>
  )
}