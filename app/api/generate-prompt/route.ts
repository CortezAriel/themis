import { generateText } from 'ai'
import { google } from '@ai-sdk/google'

export const runtime = 'nodejs'

interface PromptRequest {
  role: string
  objective: string
  context: string
  specialty: string
  jurisdiction: string
  references: string
  constraints: string
  outputFormat: string
}

export async function POST(request: Request) {
  try {
    const body: PromptRequest = await request.json()

    // Build the master prompt
    const masterPrompt = `You are an expert legal AI assistant. Generate a professional legal prompt based on these specifications:

**Role:** ${body.role}
**Objective:** ${body.objective}
**Context:** ${body.context}
**Legal Specialty:** ${body.specialty}
**Jurisdiction:** ${body.jurisdiction}
**References:** ${body.references}
**Constraints:** ${body.constraints}
**Output Format:** ${body.outputFormat}

Create a comprehensive, detailed legal prompt that can be used to instruct an AI model or legal professional. The prompt should:
1. Be highly specific and actionable
2. Include relevant legal considerations for the ${body.jurisdiction} jurisdiction
3. Incorporate ${body.specialty} expertise
4. Follow the requested output format
5. Address all constraints mentioned
6. Reference relevant legal standards and best practices

Generate only the final prompt text, without any preamble or explanation.`

    const result = await generateText({
      model: google('gemini-2.5-flash'),
      prompt: masterPrompt,
      temperature: 0.7,
      maxTokens: 2000,
    })

    return Response.json({
      success: true,
      prompt: result.text,
      usage: {
        promptTokens: result.usage?.promptTokens || 0,
        completionTokens: result.usage?.completionTokens || 0,
      },
    })
  } catch (error) {
    console.error('[v0] Error generating prompt:', error)
    return Response.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to generate prompt',
      },
      { status: 500 }
    )
  }
}
