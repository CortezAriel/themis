'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useUser } from '@/lib/contexts/user-context'
import { Button } from '@/components/ui/button'
import { ProcessingPipeline } from '@/components/processing-pipeline'
import { PromptForm } from '@/components/prompt-form'

export default function GeneratorPage() {
  const router = useRouter()
  const { user, isAuthenticated, addPrompt } = useUser()
  const [isProcessing, setIsProcessing] = useState(false)
  const [generatedPrompt, setGeneratedPrompt] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  if (!isAuthenticated) {
    router.push('/login')
    return null
  }

  const handleGeneratePrompt = async (formData: {
    title: string
    role: string
    objective: string
    context: string
    specialty: string
    jurisdiction: string
    references: string
    constraints: string
    outputFormat: string
  }) => {
    setIsProcessing(true)
    setError(null)
    setGeneratedPrompt(null)

    try {
      // Call the API to generate the prompt
      const response = await fetch('/api/generate-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: formData.role,
          objective: formData.objective,
          context: formData.context,
          specialty: formData.specialty,
          jurisdiction: formData.jurisdiction,
          references: formData.references,
          constraints: formData.constraints,
          outputFormat: formData.outputFormat,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate prompt')
      }

      const data = await response.json()
      setGeneratedPrompt(data.prompt)

      // Save to history
      addPrompt({
        id: Math.random().toString(36).substring(7),
        title: formData.title,
        role: formData.role,
        objective: formData.objective,
        context: formData.context,
        specialty: formData.specialty,
        jurisdiction: formData.jurisdiction,
        references: formData.references,
        constraints: formData.constraints,
        outputFormat: formData.outputFormat,
        generatedPrompt: data.prompt,
        createdAt: new Date(),
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setIsProcessing(false)
    }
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
            <Link href="/dashboard">
              <Button variant="outline" size="sm">
                Dashboard
              </Button>
            </Link>
            <Link href="/profile">
              <Button variant="outline" size="sm">
                Profile
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Generate Legal Prompt</h1>
            <p className="text-muted-foreground mb-8">
              Configure your legal prompt parameters and let our AI generate a professional prompt tailored to your needs.
            </p>
            <PromptForm onSubmit={handleGeneratePrompt} isLoading={isProcessing} />
          </div>

          {/* Processing & Results Section */}
          <div className="space-y-6">
            {isProcessing && <ProcessingPipeline />}

            {error && (
              <div className="p-4 bg-destructive/10 border border-destructive rounded-lg">
                <p className="text-destructive font-medium">Error</p>
                <p className="text-sm text-destructive/80 mt-1">{error}</p>
              </div>
            )}

            {generatedPrompt && (
              <div className="space-y-4">
                <div className="p-6 rounded-lg border border-border bg-card">
                  <h2 className="text-lg font-semibold text-foreground mb-4">Generated Prompt</h2>
                  <div className="p-4 bg-background rounded border border-border max-h-96 overflow-y-auto">
                    <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                      {generatedPrompt}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    className="flex-1 bg-primary hover:bg-primary/90"
                    onClick={() => {
                      navigator.clipboard.writeText(generatedPrompt)
                    }}
                  >
                    Copy Prompt
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      setGeneratedPrompt(null)
                      setError(null)
                    }}
                  >
                    Generate Another
                  </Button>
                </div>
              </div>
            )}

            {!isProcessing && !generatedPrompt && !error && (
              <div className="p-8 rounded-lg border border-dashed border-border flex items-center justify-center min-h-96">
                <div className="text-center">
                  <p className="text-muted-foreground">Fill in the form and click &quot;Generate Prompt&quot;</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
