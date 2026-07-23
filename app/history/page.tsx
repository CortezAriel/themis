'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useUser } from '@/lib/contexts/user-context'
import { Button } from '@/components/ui/button'

export default function HistoryPage() {
  const router = useRouter()
  const { isAuthenticated, prompts } = useUser()
  const [expandedId, setExpandedId] = useState<string | null>(null)

  if (!isAuthenticated) {
    router.push('/login')
    return null
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/">
            <div className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent cursor-pointer hover:opacity-80">
              LegalAI
            </div>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/generator">
              <Button className="bg-primary hover:bg-primary/90">New Prompt</Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline">Dashboard</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Prompt History</h1>
          <p className="text-muted-foreground">
            Access and manage all your previously generated prompts
          </p>
        </div>

        {prompts.length > 0 ? (
          <div className="space-y-4">
            {prompts.map((prompt) => (
              <div
                key={prompt.id}
                className="border border-border rounded-lg bg-card overflow-hidden hover:border-primary/50 transition-colors"
              >
                <button
                  onClick={() =>
                    setExpandedId(expandedId === prompt.id ? null : prompt.id)
                  }
                  className="w-full p-6 text-left hover:bg-card/80 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-foreground mb-2">
                        {prompt.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        {prompt.objective}
                      </p>
                      <div className="flex gap-2 flex-wrap">
                        <span className="px-2 py-1 text-xs bg-primary/10 text-primary rounded">
                          {prompt.specialty}
                        </span>
                        <span className="px-2 py-1 text-xs bg-accent/10 text-accent rounded">
                          {prompt.jurisdiction}
                        </span>
                        <span className="px-2 py-1 text-xs bg-muted/50 text-muted-foreground rounded">
                          {new Date(prompt.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div className="ml-4 text-muted-foreground">
                      {expandedId === prompt.id ? '▼' : '▶'}
                    </div>
                  </div>
                </button>

                {expandedId === prompt.id && (
                  <div className="border-t border-border p-6 bg-background/50">
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-medium text-foreground mb-2">
                          Generated Prompt
                        </h4>
                        <div className="p-4 bg-background border border-border rounded max-h-64 overflow-y-auto">
                          <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                            {prompt.generatedPrompt}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="font-medium text-foreground">Role</p>
                          <p className="text-muted-foreground">{prompt.role}</p>
                        </div>
                        <div>
                          <p className="font-medium text-foreground">Output Format</p>
                          <p className="text-muted-foreground">{prompt.outputFormat}</p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <Button
                          size="sm"
                          className="flex-1 bg-primary hover:bg-primary/90"
                          onClick={() => {
                            navigator.clipboard.writeText(prompt.generatedPrompt)
                          }}
                        >
                          Copy Prompt
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            window.open(
                              `mailto:?subject=${encodeURIComponent(prompt.title)}&body=${encodeURIComponent(prompt.generatedPrompt)}`
                            )
                          }}
                        >
                          Email
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 rounded-lg border border-dashed border-border">
            <p className="text-muted-foreground mb-4">No prompts generated yet</p>
            <Link href="/generator">
              <Button className="bg-primary hover:bg-primary/90">
                Create Your First Prompt
              </Button>
            </Link>
          </div>
        )}
      </div>
    </main>
  )
}
