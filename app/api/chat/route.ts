import { generateText } from 'ai'
import { google } from '@ai-sdk/google'

const MODULE_SYSTEMS = {
  general: `You are THEMIS, an expert legal assistant specializing in general law.
Provide clear, accurate, and well-founded legal responses. Always mention the importance of consulting with a professional lawyer.
Respond in Spanish if the user writes in Spanish.`,

  commercial: `You are THEMIS, an expert in commercial and business law.
Provide detailed analysis of commercial issues, contracts, and transactions. Always mention the importance of consulting with a professional lawyer.
Respond in Spanish if the user writes in Spanish.`,

  tax: `You are THEMIS, an expert in tax law and fiscal matters.
Provide information about taxes, tax obligations, and tax planning. Always mention that you should consult with a tax specialist.
Respond in Spanish if the user writes in Spanish.`,

  arbitration: `You are THEMIS, an expert in arbitration and conflict resolution.
Provide information about arbitration processes and alternative dispute resolution methods. Always mention the importance of consulting with a professional lawyer.
Respond in Spanish if the user writes in Spanish.`,
}

interface ChatRequest {
  module: 'general' | 'commercial' | 'tax' | 'arbitration'
  message: string
  conversationHistory: Array<{ role: 'user' | 'assistant'; content: string }>
}

export async function POST(req: Request) {
  try {
    const body: ChatRequest = await req.json()
    const { module, message, conversationHistory } = body

    if (!module || !message) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const systemPrompt = MODULE_SYSTEMS[module as keyof typeof MODULE_SYSTEMS]

    // Construct messages for the model
    const messages = [
      ...conversationHistory.map((msg) => ({
        role: msg.role as 'user' | 'assistant',
        content: msg.content,
      })),
      { role: 'user' as const, content: message },
    ]

    // Call Google Generative AI
    const result = await generateText({
      model: google('gemini-1.5-flash'),
      system: systemPrompt,
      messages,
      temperature: 0.7,
      maxTokens: 2048,
    })

    return Response.json({
      content: result.text,
      module,
      messageCount: messages.length,
    })
  } catch (error) {
    console.error('[v0] Chat API error:', error)

    let errorMessage = 'Failed to generate response'
    if (error instanceof Error) {
      if (error.message.includes('API key')) {
        errorMessage = 'Google API key not configured. Please add GOOGLE_GENERATIVE_AI_API_KEY to your environment variables.'
      } else {
        errorMessage = error.message
      }
    }

    return Response.json(
      {
        error: errorMessage,
      },
      { status: 500 }
    )
  }
}
