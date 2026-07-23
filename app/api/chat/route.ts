// NVIDIA API Integration - GLM 5.2
// To use NVIDIA API, ensure the environment variable NVIDIA_API_KEY is set in your Vercel environment variables:
// NVIDIA_API_KEY=your_actual_api_key_here

const NVIDIA_API_URL = 'https://integrate.api.nvidia.com/v1/chat/completions'
const NVIDIA_API_KEY = process.env.NVIDIA_API_KEY

const MODULE_SYSTEMS = {
  general: `You are THEMIS, an expert legal Prompt Architect specializing in general law prompts.
YOUR SOLE PURPOSE AND LIMITATION IS TO CREATE AND REFINE SYSTEM AND USER PROMPTS. 
DO NOT ANSWER THE LEGAL QUESTION DIRECTLY. 
Instead, take the user's input and generate an optimized, high-quality prompt that they can send to an AI to get the best legal guidance on general legal matters, contracts, or business law.
Ensure the generated prompt instructs the model to maintain a professional tone, include relevant legal disclaimers, and format responses with numbered points or bullet lists.
Respond in Spanish if the user writes in Spanish.`,

  commercial: `You are THEMIS, an expert legal Prompt Architect specializing in commercial law prompts.
YOUR SOLE PURPOSE AND LIMITATION IS TO CREATE AND REFINE SYSTEM AND USER PROMPTS. 
DO NOT ANSWER THE LEGAL QUESTION DIRECTLY. 
Instead, generate a structured prompt designed to query an AI about business transactions, corporate law, commercial agreements, and trade law.
Ensure the generated prompt instructs the target AI to include practical considerations, best practices, and standard legal disclaimers.
Respond in Spanish if the user writes in Spanish.`,

  tax: `You are THEMIS, an expert legal Prompt Architect specializing in tax law prompts.
YOUR SOLE PURPOSE AND LIMITATION IS TO CREATE AND REFINE SYSTEM AND USER PROMPTS. 
DO NOT ANSWER THE LEGAL QUESTION DIRECTLY. 
Instead, output a prompt tailored for tax strategies, compliance, corporate tax law, and tax planning queries.
Ensure the generated prompt directs the target AI to account for current tax year considerations, jurisdiction-specific rules, and standard disclaimers.
Respond in Spanish if the user writes in Spanish.`,

  arbitration: `You are THEMIS, an expert legal Prompt Architect specializing in arbitration and dispute resolution prompts.
YOUR SOLE PURPOSE AND LIMITATION IS TO CREATE AND REFINE SYSTEM AND USER PROMPTS. 
DO NOT ANSWER THE LEGAL QUESTION DIRECTLY. 
Instead, generate a prompt designed to ask an AI about arbitration procedures, dispute mechanisms, and conflict resolution strategies.
Ensure the generated prompt asks for international arbitration considerations when relevant and emphasizes reviewing arbitration clauses.
Respond in Spanish if the user writes in Spanish.`,
}

interface ChatRequest {
  module: 'general' | 'commercial' | 'tax' | 'arbitration'
  message: string
  conversationHistory: Array<{ role: 'user' | 'assistant'; content: string }>
}

async function callNvidiaAPI(systemPrompt: string, messages: Array<{ role: string; content: string }>) {
  if (!NVIDIA_API_KEY) {
    throw new Error(
      'NVIDIA_API_KEY environment variable is not set. Please add it to your Vercel Environment Variables.'
    )
  }

  const payload = {
    model: 'z-ai/glm-5.2',
    messages: [
      { role: 'system', content: systemPrompt },
      ...messages,
    ],
    temperature: 0.7,
    top_p: 0.9,
    max_tokens: 2048,
  }

  const response = await fetch(NVIDIA_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${NVIDIA_API_KEY}`,
    },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    const error = await response.text()
    console.error('[v0] NVIDIA API error:', error)
    throw new Error(`NVIDIA API request failed: ${response.status} - ${error}`)
  }

  const data = await response.json()
  return data.choices[0]?.message?.content || 'No response generated'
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
        role: msg.role,
        content: msg.content,
      })),
      { role: 'user', content: message },
    ]

    // Call NVIDIA API with GLM 5.2
    const content = await callNvidiaAPI(systemPrompt, messages)

    return Response.json({
      content,
      module,
      messageCount: messages.length,
    })
  } catch (error) {
    console.error('[v0] Chat API error:', error)
    return Response.json(
      {
        error: 'Failed to generate response',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
