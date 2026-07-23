'use client'

interface ProcessingPipelineProps {
  steps: number
}

export function ProcessingPipeline({ steps }: ProcessingPipelineProps) {
  const pipelineSteps = [
    'Analyzing query context',
    'Retrieving legal framework',
    'Structuring response',
    'Formatting output',
    'Validating accuracy',
    'Optimizing clarity',
    'Finalizing response',
    'Ready',
  ]

  return (
    <div className="flex gap-4 p-4 rounded-lg border border-border bg-muted/50 w-full max-w-2xl">
      {pipelineSteps.map((step, index) => (
        <div key={index} className="flex flex-col items-center gap-2">
          <div
            className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
              index < steps
                ? 'bg-primary border-primary text-primary-foreground'
                : index === steps
                  ? 'border-primary animate-pulse'
                  : 'border-border text-muted-foreground'
            }`}
          >
            {index < steps && (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            )}
            {index === steps && <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />}
            {index > steps && <span className="text-xs font-medium">{index + 1}</span>}
          </div>
          <span className="text-xs text-center text-muted-foreground leading-tight max-w-[60px]">
            {step}
          </span>
        </div>
      ))}
    </div>
  )
}
