'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { useUser } from '@/lib/contexts/user-context'
import { ChatInterface } from '@/components/chat-interface'

interface ChatPageWrapperProps {
  module: 'general' | 'commercial' | 'tax' | 'arbitration'
}

function ChatPageContent({ module }: ChatPageWrapperProps) {
  const searchParams = useSearchParams()
  const chatId = searchParams.get('id')
  const { chats } = useUser()

  const chat = chatId ? chats.find((c) => c.id === chatId && c.module === module) : null

  return <ChatInterface module={module} chatId={chatId || undefined} initialMessages={chat?.messages} />
}

export function ChatPageWrapper({ module }: ChatPageWrapperProps) {
  return (
    <Suspense fallback={<div className="flex-1 flex items-center justify-center text-muted-foreground">Cargando...</div>}>
      <ChatPageContent module={module} />
    </Suspense>
  )
}
