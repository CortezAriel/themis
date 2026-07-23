'use client'

import React, { createContext, useContext, useState, useCallback } from 'react'

export interface User {
  id: string
  email: string
  name: string
  country?: 'El Salvador' | 'Guatemala' | 'Panamá' | 'Honduras' | 'México' | 'Colombia' | 'Costa Rica' | 'Nicaragua'
  createdAt: Date
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  createdAt: Date
}

export interface LegalModuleChat {
  id: string
  module: 'general' | 'commercial' | 'tax' | 'arbitration'
  messages: ChatMessage[]
  createdAt: Date
  updatedAt: Date
  title: string
}

export interface UserSettings {
  theme: 'light' | 'dark' | 'auto'
  emailNotifications: boolean
  defaultJurisdiction: string
}

interface UserContextType {
  user: User | null
  isAuthenticated: boolean
  settings: UserSettings
  chats: LegalModuleChat[]
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, name: string) => Promise<void>
  logout: () => void
  updateSettings: (settings: Partial<UserSettings>) => void
  addChat: (chat: LegalModuleChat) => void
  updateChat: (chatId: string, updates: Partial<LegalModuleChat>) => void
  addMessage: (chatId: string, message: ChatMessage) => void
  deleteChat: (chatId: string) => void
  updateUser: (user: Partial<User>) => void
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [chats, setChats] = useState<LegalModuleChat[]>([])
  const [settings, setSettings] = useState<UserSettings>({
    theme: 'auto',
    emailNotifications: true,
    defaultJurisdiction: 'US Federal',
  })

  const login = useCallback(async (email: string, password: string) => {
    const newUser: User = {
      id: Math.random().toString(36).substring(7),
      email,
      name: email.split('@')[0],
      createdAt: new Date(),
    }
    setUser(newUser)
  }, [])

  const register = useCallback(async (email: string, password: string, name: string) => {
    const newUser: User = {
      id: Math.random().toString(36).substring(7),
      email,
      name,
      createdAt: new Date(),
    }
    setUser(newUser)
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setChats([])
  }, [])

  const updateSettings = useCallback((newSettings: Partial<UserSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }))
  }, [])

  const addChat = useCallback((chat: LegalModuleChat) => {
    setChats((prev) => [chat, ...prev])
  }, [])

  const updateChat = useCallback((chatId: string, updates: Partial<LegalModuleChat>) => {
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === chatId ? { ...chat, ...updates, updatedAt: new Date() } : chat
      )
    )
  }, [])

  const addMessage = useCallback((chatId: string, message: ChatMessage) => {
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === chatId
          ? {
              ...chat,
              messages: [...chat.messages, message],
              updatedAt: new Date(),
            }
          : chat
      )
    )
  }, [])

  const deleteChat = useCallback((chatId: string) => {
    setChats((prev) => prev.filter((chat) => chat.id !== chatId))
  }, [])

  const updateUser = useCallback((updates: Partial<User>) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : null))
  }, [])

  return (
    <UserContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        settings,
        chats,
        login,
        register,
        logout,
        updateSettings,
        addChat,
        updateChat,
        addMessage,
        deleteChat,
        updateUser,
      }}
    >
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}
