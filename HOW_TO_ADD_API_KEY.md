# How to Add Your NVIDIA API Key - Step by Step

## Quick Answer
Add this line to your `.env.local` file in the project root:
```
NVIDIA_API_KEY=your_api_key_here
```

---

## Detailed Steps

### Step 1: Get Your NVIDIA API Key

#### If you don't have one yet:
1. Go to https://console.nvidia.com/
2. Click "Sign In" or "Sign Up"
3. Create an account (if needed)
4. Verify your email
5. Log in to your account

#### Get your API Key:
1. In NVIDIA Console, find **API Keys** section
2. Click **Create API Key** or **Generate Key**
3. Select **Integrate API**
4. Copy the generated key (it looks like: `nvapi-xxxxxxxxxxxxx`)
5. Save it somewhere safe (you'll use it next)

---

### Step 2: Create `.env.local` File

The `.env.local` file tells your app where to find your API key.

#### Windows/Mac/Linux:
1. Open your project folder
2. Create a new file named `.env.local` (with the dot at the beginning)
3. Add this content:

```
NVIDIA_API_KEY=your_api_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

#### Replace `your_api_key_here` with your actual API key

Example:
```
NVIDIA_API_KEY=nvapi-1234567890abcdef
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

---

### Step 3: Save and Verify

1. **Save the file** (Ctrl+S / Cmd+S)
2. **File name should be**: `.env.local` (not `.env.local.txt`)
3. **Location**: Root of your project (same folder as `package.json`)

Your project structure should look like:
```
themis-os/
├── .env.local          ← THIS FILE (contains your API key)
├── app/
├── components/
├── package.json
├── pnpm-lock.yaml
└── ... other files
```

---

### Step 4: Restart Your Development Server

```bash
# Stop current server (Ctrl+C)
# Then restart:
pnpm dev
```

**Important**: You must restart the server after changing `.env.local`

---

### Step 5: Test It Works

1. Open http://localhost:3000
2. Create an account or log in
3. Click **Nuevo Chat** or select a legal module
4. Type a test message like:
   ```
   ¿Cuáles son mis derechos como consumidor?
   ```
5. **If it works**: You'll get a response from THEMIS AI
6. **If it doesn't work**: See troubleshooting below

---

## ✅ Verification Checklist

- [ ] `.env.local` file created in project root
- [ ] File starts with a dot: `.env.local` (not `env.local`)
- [ ] Contains: `NVIDIA_API_KEY=your_key`
- [ ] API key starts with `nvapi-`
- [ ] Dev server restarted after creating file
- [ ] Can see "Comienza una conversación" message in chat
- [ ] Test message gets a response

---

## 🔒 Important Security Notes

### ⚠️ DO NOT:
- ❌ Share your `.env.local` file
- ❌ Commit `.env.local` to GitHub
- ❌ Post your API key in messages or documentation
- ❌ Upload `.env.local` to any server

### ✅ DO:
- ✅ Keep it private and local only
- ✅ Use `.gitignore` (already configured)
- ✅ Use Vercel's encrypted env vars for production
- ✅ Regenerate key if accidentally shared

---

## If It's Not Working

### Error: "NVIDIA_API_KEY is not set"
**Solution:**
1. Verify `.env.local` file exists
2. Check file name is exactly `.env.local` (with dot)
3. Check it's in the root directory (same as `package.json`)
4. Restart dev server: `pnpm dev`
5. Try again

### Error: "401 Unauthorized"
**Solution:**
1. Your API key is invalid or expired
2. Generate a new key from NVIDIA console
3. Update `.env.local` with new key
4. Restart dev server
5. Try again

### Error: "429 Rate Limited"
**Solution:**
1. You've sent too many requests
2. Wait a few minutes
3. Check NVIDIA console for rate limits
4. Consider upgrading your API plan

### No response in chat
**Solution:**
1. Check browser console for errors (F12)
2. Open network tab and look for failed requests
3. Verify `.env.local` is correctly set
4. Restart both: app and dev server
5. Try with a simpler question

---

## 📁 File Location Reference

```
On your computer:
C:\Users\YourName\Documents\themis-os\.env.local
                                        ↑
                                  Create this file here

Content should be:
NVIDIA_API_KEY=your_actual_api_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

---

## 🚀 For Production (Vercel)

When deploying to Vercel, add environment variable differently:

1. Go to **Vercel Dashboard**
2. Select your **Project**
3. Click **Settings**
4. Go to **Environment Variables**
5. Add new variable:
   - **Name**: `NVIDIA_API_KEY`
   - **Value**: Your API key
   - **Environments**: Check all boxes
6. Save
7. **Redeploy** your application

---

## Example `.env.local` File

Here's a complete example:

```bash
# NVIDIA API Configuration
# Get your key from https://console.nvidia.com/
NVIDIA_API_KEY=nvapi-1234567890abcdefghijklmnopqrst

# Application Settings
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

---

## Testing the Chat

After adding your API key, test with these:

**General Law:**
```
¿Cómo hago un contrato válido?
```

**Commercial Law:**
```
¿Cómo crear una empresa?
```

**Tax:**
```
¿Cuáles son mis obligaciones fiscales?
```

**Arbitration:**
```
¿Qué es un arbitraje comercial?
```

---

## Troubleshooting Checklist

- [ ] File name: `.env.local` (starts with dot)
- [ ] Location: Project root (same as package.json)
- [ ] Content: `NVIDIA_API_KEY=your_key`
- [ ] API key: Starts with `nvapi-`
- [ ] Server: Restarted after file creation
- [ ] Browser: Refreshed (F5 or Ctrl+R)
- [ ] Check: Browser console (F12) for errors
- [ ] Network tab: Look for failed API requests

---

## Still Need Help?

1. **Check**: See `QUICKSTART_MOBILE.md` for 5-minute setup
2. **Read**: See `NVIDIA_API_SETUP.md` for complete guide
3. **Search**: `"NVIDIA_API_KEY not set"` error in docs
4. **Contact**: NVIDIA support at https://console.nvidia.com/help

---

## Summary

```
Three simple things:
1. Get API key from NVIDIA console
2. Create .env.local file
3. Add: NVIDIA_API_KEY=your_key
4. Restart server
5. Done!
```

That's it! Your THEMIS app should now respond to legal questions using NVIDIA AI. 🚀
