# Quick Start Guide - Mobile Responsive THEMIS OS with NVIDIA AI

## 🚀 5-Minute Setup

### 1. Get Your NVIDIA API Key
1. Go to [https://console.nvidia.com/](https://console.nvidia.com/)
2. Sign in or create an account
3. Generate a new API key
4. Copy it

### 2. Setup Environment Variables
Create `.env.local` in the project root:

```bash
NVIDIA_API_KEY=paste_your_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

### 3. Install Dependencies & Run
```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000` in your browser.

---

## 📱 Mobile Responsiveness Features

The application is fully responsive and works on all devices:

### Mobile Features
- **Hamburger Menu**: Sidebar toggles with a menu button on mobile
- **Responsive Layout**: All content adapts to screen size
- **Touch-Friendly**: Large touch targets and proper spacing
- **Optimized Text**: Font sizes scale appropriately for readability
- **Efficient Input**: Mobile-optimized chat input with send button

### Breakpoints
- **Mobile**: < 768px (up to tablet)
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Tested Screen Sizes
- ✅ iPhone SE (375x667)
- ✅ iPhone 12 (390x844)
- ✅ iPhone 14 Pro Max (430x932)
- ✅ Samsung Galaxy S21 (360x800)
- ✅ iPad (768x1024)
- ✅ Desktop (1024px+)

---

## 🤖 AI Integration - NVIDIA GLM-5.2

### How to Use
1. Open any legal module (Asistente General, Mercantil, Tributario, or Arbitraje)
2. Type your legal question or topic
3. Press Enter or click Send
4. THEMIS responds with expert legal guidance

### Example Prompts

**General Law:**
- "¿Cuáles son los requisitos para un contrato válido?"
- "¿Cómo puedo proteger mis derechos como consumidor?"

**Commercial Law:**
- "¿Cuál es el proceso para constituir una sociedad mercantil?"
- "¿Qué es un acuerdo de distribución?"

**Tax Law:**
- "¿Cómo puedo optimizar mis impuestos empresariales?"
- "¿Cuáles son las obligaciones fiscales de una PYME?"

**Arbitration:**
- "¿Qué ventajas tiene el arbitraje comercial?"
- "¿Cómo se ejecuta una sentencia arbitral?"

---

## 🛠️ Troubleshooting

### Chat Not Responding
**Problem**: Messages don't get responses
- Check that `NVIDIA_API_KEY` is set in `.env.local`
- Verify your API key is valid in the NVIDIA console
- Restart the dev server: `Ctrl+C` then `pnpm dev`

### "Missing environment variable" Error
- Create `.env.local` file in project root
- Add: `NVIDIA_API_KEY=your_key_here`
- Restart dev server

### Mobile Layout Issues
- Clear browser cache: `Ctrl+Shift+Delete`
- Refresh page: `Ctrl+Shift+R` (hard refresh)
- Check viewport is set to mobile in dev tools

### API Rate Limit
- Wait a few moments
- Check your API usage in NVIDIA console
- Consider upgrading your plan if needed

---

## 📱 Mobile Testing

### Test on Your Phone
1. Find your computer's IP address:
   ```bash
   # macOS/Linux
   ipconfig getifaddr en0
   
   # Windows
   ipconfig
   ```

2. On your phone, visit: `http://YOUR_IP:3000`

3. Test all features on mobile

### Mobile Dev Tools (Desktop)
- Open DevTools: `F12`
- Click device toggle: `Ctrl+Shift+M`
- Select device preset (iPhone, Android, etc.)
- Test responsive behavior

---

## 📊 Application Features

### Legal Modules
1. **Asistente General** - General legal guidance
2. **Mercantil** - Commercial & business law
3. **Tributario** - Tax & compliance
4. **Arbitraje** - Dispute resolution

### User Features
- 🌍 Country selection (8 Latin American countries)
- 💬 Chat history by module
- 📝 Rename and delete chats
- 👤 User profiles
- 🎨 Dark/Light theme support

### Chat Features
- ✅ Real-time responses from NVIDIA AI
- 📋 Copy message to clipboard
- 💾 Download conversations as text
- 🔄 Conversation history preserved
- ⚡ Fast response times

---

## 🚀 Deployment to Vercel

### Step 1: Connect GitHub
1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "New Project"
4. Select your GitHub repository

### Step 2: Add Environment Variables
1. In Vercel project settings
2. Go to Environment Variables
3. Add: `NVIDIA_API_KEY` = your_key
4. Select all environments

### Step 3: Deploy
1. Vercel automatically deploys on push
2. Your app is live at `https://your-app.vercel.app`

---

## 🔒 Security Reminders

- ✅ Never commit `.env.local` to GitHub
- ✅ Keep your API key private
- ✅ Use Vercel's encrypted environment variables
- ✅ Rotate API keys periodically
- ✅ Monitor API usage

---

## 📚 System Prompts

Each legal module has specialized prompts. The system automatically:
- Responds in Spanish if user writes in Spanish
- Includes appropriate legal disclaimers
- Recommends professional consultation when needed
- Formats responses clearly with lists/bullet points

You can customize prompts by editing `/app/api/chat/route.ts`

---

## 🎯 Next Steps

1. ✅ Set up NVIDIA API key
2. ✅ Create `.env.local`
3. ✅ Run `pnpm install`
4. ✅ Run `pnpm dev`
5. ✅ Test on mobile
6. ✅ Test all chat modules
7. ✅ Deploy to Vercel (optional)

---

## 📖 Full Documentation

For detailed setup and troubleshooting:
- See `NVIDIA_API_SETUP.md` for complete API configuration
- See `README.md` for project overview

---

## Need Help?

1. Check `NVIDIA_API_SETUP.md` for API-specific issues
2. Review console logs: `pnpm dev`
3. Test with a simple prompt first
4. Check NVIDIA console for API status

Enjoy using THEMIS OS! 🎉
