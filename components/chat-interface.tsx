'use client'

import { useState, useRef, useEffect } from 'react'
import { useUser, ChatMessage } from '@/lib/contexts/user-context'
import { Button } from '@/components/ui/button'
import { ProcessingPipeline } from '@/components/processing-pipeline'
import { Send, Copy, Download } from 'lucide-react'

interface ChatInterfaceProps {
  module: 'general' | 'commercial' | 'tax' | 'arbitration'
  chatId?: string
  initialMessages?: ChatMessage[]
}

export function ChatInterface({ module, chatId, initialMessages = [] }: ChatInterfaceProps) {
  const { addChat, addMessage, updateChat, chats } = useUser()
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages)
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showProcessing, setShowProcessing] = useState(false)
  const [processingSteps, setProcessingSteps] = useState(0)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!input.trim()) return

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      createdAt: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsLoading(true)
    setShowProcessing(true)
    setProcessingSteps(0)

    // Simulate processing steps
    const stepInterval = setInterval(() => {
      setProcessingSteps((prev) => (prev < 8 ? prev + 1 : 8))
    }, 200)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          module,
          message: input,
          conversationHistory: messages,
        }),
      })

      clearInterval(stepInterval)
      setProcessingSteps(8)

      if (!response.ok) {
        throw new Error('Failed to generate response')
      }

      const data = await response.json()
      const assistantMessage: ChatMessage = {
        id: Date.now().toString(),
        role: 'assistant',
        content: data.content,
        createdAt: new Date(),
      }

      const updatedMessages = [...messages, userMessage, assistantMessage]
      setMessages(updatedMessages)

      // Update or create chat in context
      if (chatId) {
        updateChat(chatId, {
          messages: updatedMessages,
        })
      } else {
        const newChat = {
          id: Date.now().toString(),
          module,
          messages: updatedMessages,
          title: input.substring(0, 50),
          createdAt: new Date(),
          updatedAt: new Date(),
        }
        addChat(newChat)
      }
    } catch (error) {
      console.error('[v0] Chat error:', error)
      const errorMessage: ChatMessage = {
        id: Date.now().toString(),
        role: 'assistant',
        content: 'Lo siento, encontré un error generando la respuesta. Por favor intenta de nuevo.',
        createdAt: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
      setShowProcessing(false)
      clearInterval(stepInterval as unknown as NodeJS.Timeout)
    }
  }

  const handleCopyMessage = (content: string) => {
    navigator.clipboard.writeText(content)
  }

  const handleDownloadMessage = (content: string) => {
    const element = document.createElement('a')
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content))
    element.setAttribute('download', `themis-${Date.now()}.txt`)
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="flex flex-col h-full bg-background w-full">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-3 md:px-6 py-4 md:py-6 space-y-3 md:space-y-4">
        {messages.length === 0 && !showProcessing && (
          <div className="h-full flex items-center justify-center text-center px-4">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-foreground mb-2">Comienza una conversación</h2>
              <p className="text-xs md:text-base text-muted-foreground">Preguntame cualquier cosa sobre derecho.</p>
            </div>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-2 md:gap-4 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {message.role === 'assistant' && (
              <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-gradient-to-br from-primary to-accent flex-shrink-0 flex items-center justify-center hidden md:flex">
                <span className="text-xs font-bold text-primary-foreground">T</span>
              </div>
            )}
            <div
              className={`max-w-xs md:max-w-2xl rounded-lg p-3 md:p-4 ${
                message.role === 'user'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-foreground border border-border'
              }`}
            >
              <p className="whitespace-pre-wrap text-xs md:text-sm leading-relaxed">{message.content}</p>
              {message.role === 'assistant' && (
                <div className="flex gap-2 mt-2 md:mt-3 pt-2 md:pt-3 border-t border-border/50">
                  <button
                    onClick={() => handleCopyMessage(message.content)}
                    className="p-1 hover:bg-background/50 rounded transition-colors"
                    title="Copy"
                  >
                    <Copy className="w-3 h-3 md:w-4 md:h-4" />
                  </button>
                  <button
                    onClick={() => handleDownloadMessage(message.content)}
                    className="p-1 hover:bg-background/50 rounded transition-colors"
                    title="Download"
                  >
                    <Download className="w-3 h-3 md:w-4 md:h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {showProcessing && <ProcessingPipeline steps={processingSteps} />}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-border bg-card p-3 md:p-4">
        <div className="w-full md:max-w-4xl md:mx-auto flex gap-2 md:gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault()
                handleSendMessage()
              }
            }}
            placeholder="Describe lo que necesitas..."
            disabled={isLoading}
            className="flex-1 bg-background border border-border rounded-lg px-3 md:px-4 py-2 md:py-3 text-xs md:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
          />
          <Button
            onClick={handleSendMessage}
            disabled={isLoading || !input.trim()}
            className="gap-1 md:gap-2 px-3 md:px-4"
            size="sm"
          >
            <Send className="w-4 h-4" />
            <span className="hidden md:inline">Enviar</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
