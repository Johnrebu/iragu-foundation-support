# Netlify Deployment Guide

## Step 1: Connect to GitHub
1. Push your project to GitHub
2. Go to [Netlify](https://netlify.com) and click **"New site from Git"**
3. Authorize GitHub and select your repository
4. Netlify will auto-detect the build settings (should be correct)

## Step 2: Add Environment Variable
1. In Netlify Dashboard → **Site settings** → **Build & deploy** → **Environment**
2. Click **Edit variables**
3. Add your OpenAI API key:
   - **Key:** `OPENAI_API_KEY`
   - **Value:** Your OpenAI API key from https://platform.openai.com/api-keys

## Step 3: Deploy
Click **Deploy site** and wait for deployment to complete.

## What's Configured
- ✅ Frontend build: `npm run build` → `dist/` folder
- ✅ API Functions: Netlify Functions handle `/api/chatbot` requests
- ✅ SPA Routing: All routes redirect to `index.html`
- ✅ Node bundler: esbuild for fast function builds

## Testing
1. Go to your Netlify domain (e.g., `https://your-site.netlify.app`)
2. Open the chat widget (blue button bottom-right)
3. Ask a question about the academy
4. You should get an AI response powered by OpenAI

## If Chat Isn't Working
1. Check Netlify **Functions** tab for error logs
2. Verify `OPENAI_API_KEY` is set in Environment variables
3. Check browser Console (F12) for any fetch errors
4. Make sure your OpenAI account has API credits

## File Structure
```
netlify/
  functions/
    chatbot.ts          # Netlify serverless function
netlify.toml            # Netlify configuration
src/
  components/
    Chatbot.tsx         # Frontend chat widget
```

## Important: Remove Exposed API Keys
⚠️ Your `.env` file contains an exposed API key. **Regenerate it immediately** at https://platform.openai.com/api-keys
Never commit `.env` to git - use `.env.example` only.
