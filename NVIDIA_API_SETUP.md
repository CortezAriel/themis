# NVIDIA API Integration Setup Guide

## Overview
This application uses the NVIDIA GLM-5.2 model through the NVIDIA AI Gateway API to power THEMIS, the conversational legal AI assistant. The system provides specialized responses for different legal domains (General, Commercial, Tax, and Arbitration).

---

## Getting Your NVIDIA API Key

### Step 1: Create a NVIDIA Account
1. Visit [https://console.nvidia.com/](https://console.nvidia.com/)
2. Sign up for a NVIDIA account if you don't already have one
3. Verify your email address

### Step 2: Obtain Your API Key
1. Log in to your NVIDIA console
2. Navigate to the API Keys section
3. Create a new API key for the Integrate API
4. Copy the generated API key (you'll need this in the next section)

---

## Setting Up Your Environment Variables

### Local Development (.env.local)

Create a `.env.local` file in the project root directory with the following:

```bash
# NVIDIA API Configuration
NVIDIA_API_KEY=your_actual_api_key_here

# Application Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

**Important**: Replace `your_actual_api_key_here` with your actual NVIDIA API key from the console.

### Production Environment (Vercel)

If deploying to Vercel:

1. Go to your Vercel project dashboard
2. Click on **Settings** → **Environment Variables**
3. Add a new environment variable:
   - **Name**: `NVIDIA_API_KEY`
   - **Value**: Your NVIDIA API key
   - **Environments**: Select all environments (Production, Preview, Development)
4. Click "Save"
5. Redeploy your application for the changes to take effect

---

## Verifying the Setup

### Test the API Connection

1. Start the development server:
```bash
pnpm dev
```

2. Open the application at `http://localhost:3000`

3. Create an account and navigate to any chat module (General, Commercial, Tax, or Arbitration)

4. Send a test message

5. If working correctly, you should receive a response from THEMIS

### Troubleshooting

**Error: "NVIDIA_API_KEY environment variable is not set"**
- Ensure `.env.local` file exists in the project root
- Check that the variable name is exactly `NVIDIA_API_KEY` (case-sensitive)
- Restart the development server after adding the environment variable

**Error: "NVIDIA API request failed: 401"**
- Your API key is invalid or expired
- Generate a new API key from the NVIDIA console
- Update your `.env.local` file with the new key

**Error: "NVIDIA API request failed: 429"**
- You've exceeded rate limits
- Wait a few moments and try again
- Check your API plan for rate limit information

**Error: "No response generated"**
- The API might be temporarily unavailable
- Check your internet connection
- Verify your API key is still valid

---

## How It Works

### Model Information
- **Model**: `z-ai/glm-5.2` (NVIDIA GLM 5.2)
- **API Endpoint**: `https://integrate.api.nvidia.com/v1/chat/completions`
- **Temperature**: 0.7 (balanced between deterministic and creative)
- **Max Tokens**: 2048 (maximum response length)

### Legal Specialization
The application uses specialized system prompts for each legal domain:

- **Asistente General** (General Law): General legal matters, contracts, business law
- **Mercantil** (Commercial Law): Business transactions, corporate law, trade law
- **Tributario** (Tax Law): Tax strategies, compliance, tax planning
- **Arbitraje** (Arbitration): Dispute resolution, arbitration procedures

Each prompt is configured to:
- Maintain professional tone
- Include appropriate legal disclaimers
- Format responses clearly with lists and bullet points
- Respond in Spanish if the user writes in Spanish
- Recommend professional consultation when appropriate

### Request Flow

1. User sends a message in the chat interface
2. The frontend sends a POST request to `/api/chat` with:
   - Legal domain/module
   - User message
   - Conversation history
3. Server prepares a request with:
   - System prompt (specialized for the legal domain)
   - Conversation history
   - User message
4. Request is sent to NVIDIA API
5. Response is processed and returned to frontend
6. Message appears in the chat interface

---

## Security Best Practices

1. **Never commit .env.local to version control**
   - The `.gitignore` file already excludes this
   - Always use environment variables for sensitive data

2. **Keep your API key private**
   - Don't share your API key in code, documentation, or messages
   - Regenerate your key if you suspect it's been compromised

3. **Monitor your API usage**
   - Check the NVIDIA console regularly for usage statistics
   - Set up alerts for unusual activity

4. **Use environment-specific keys (optional)**
   - Create separate API keys for development and production
   - Rotate keys periodically for security

---

## API Costs and Limits

For information about:
- Pricing
- Rate limits
- Token limits
- Quota usage

Please visit the [NVIDIA console documentation](https://console.nvidia.com/)

---

## Additional Resources

- [NVIDIA API Documentation](https://docs.nvidia.com/)
- [NVIDIA GLM Model Details](https://console.nvidia.com/docs/models/glm)
- [API Rate Limiting](https://docs.nvidia.com/rate-limiting)
- [Troubleshooting Guide](https://console.nvidia.com/help)

---

## Support

If you encounter issues:

1. Check the troubleshooting section above
2. Review the console logs for error messages
3. Verify your API key is valid
4. Check your internet connection
5. Contact NVIDIA support through the console

---

## Updates and Changes

This integration uses:
- NVIDIA GLM-5.2 model
- NVIDIA Integrate API v1
- REST API communication

Updates to the model, API version, or endpoints may occur. Monitor this guide for updates.
