'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

interface PromptFormProps {
  onSubmit: (formData: {
    title: string
    role: string
    objective: string
    context: string
    specialty: string
    jurisdiction: string
    references: string
    constraints: string
    outputFormat: string
  }) => void
  isLoading: boolean
}

export function PromptForm({ onSubmit, isLoading }: PromptFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    role: 'Legal AI Assistant',
    objective: '',
    context: '',
    specialty: 'Corporate Law',
    jurisdiction: 'US Federal',
    references: '',
    constraints: '',
    outputFormat: 'Detailed written analysis',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title || !formData.objective) {
      alert('Please fill in title and objective')
      return
    }
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Title */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Prompt Title *</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g., Corporate Merger Analysis"
          className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          disabled={isLoading}
        />
      </div>

      {/* Role */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Role/Persona</label>
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          disabled={isLoading}
        >
          <option>Legal AI Assistant</option>
          <option>Contract Analyst</option>
          <option>Legal Researcher</option>
          <option>Compliance Officer</option>
          <option>Corporate Counsel</option>
        </select>
      </div>

      {/* Objective */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Objective *</label>
        <textarea
          name="objective"
          value={formData.objective}
          onChange={handleChange}
          placeholder="What do you want to accomplish? Be specific."
          rows={3}
          className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          disabled={isLoading}
        />
      </div>

      {/* Context */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Context</label>
        <textarea
          name="context"
          value={formData.context}
          onChange={handleChange}
          placeholder="Background information relevant to the prompt"
          rows={3}
          className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          disabled={isLoading}
        />
      </div>

      {/* Specialty */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Legal Specialty</label>
        <select
          name="specialty"
          value={formData.specialty}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          disabled={isLoading}
        >
          <option>Corporate Law</option>
          <option>Intellectual Property</option>
          <option>Employment Law</option>
          <option>Contract Law</option>
          <option>Tax Law</option>
          <option>Real Estate Law</option>
          <option>Litigation</option>
          <option>Regulatory Compliance</option>
        </select>
      </div>

      {/* Jurisdiction */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Jurisdiction</label>
        <select
          name="jurisdiction"
          value={formData.jurisdiction}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          disabled={isLoading}
        >
          <option>US Federal</option>
          <option>US State</option>
          <option>New York</option>
          <option>California</option>
          <option>Texas</option>
          <option>UK</option>
          <option>EU</option>
          <option>International</option>
        </select>
      </div>

      {/* References */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">References/Citations</label>
        <textarea
          name="references"
          value={formData.references}
          onChange={handleChange}
          placeholder="Relevant laws, cases, or statutes"
          rows={2}
          className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          disabled={isLoading}
        />
      </div>

      {/* Constraints */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Constraints</label>
        <textarea
          name="constraints"
          value={formData.constraints}
          onChange={handleChange}
          placeholder="Any limitations or special requirements"
          rows={2}
          className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          disabled={isLoading}
        />
      </div>

      {/* Output Format */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Output Format</label>
        <select
          name="outputFormat"
          value={formData.outputFormat}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          disabled={isLoading}
        >
          <option>Detailed written analysis</option>
          <option>Executive summary</option>
          <option>Step-by-step instructions</option>
          <option>Risk assessment</option>
          <option>Comparative analysis</option>
          <option>Template</option>
        </select>
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={isLoading}
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
      >
        {isLoading ? 'Generating...' : 'Generate Prompt'}
      </Button>
    </form>
  )
}
