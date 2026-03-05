# 🤖 Dalphina Academy Chatbot - Quick Start

## Get Started in 5 Minutes

### 1. Get Your OpenAI API Key
- Go to https://platform.openai.com/api-keys
- Sign up or log in
- Create a new API key
- Copy it (you'll need this)

### 2. Deploy to Vercel (Easiest)
```bash
# Push code to GitHub
git push origin main

# Go to: https://vercel.com
# Click "Import Project"
# Select your GitHub repo
```

### 3. Add Environment Variable
- In Vercel Dashboard:
- Project Settings → Environment Variables
- Add: `OPENAI_API_KEY` = (your key from step 1)
- Deploy!

### 4. Test It!
- Visit your deployed site
- Click the chat bubble in bottom right
- Ask: "What is Impressive Font+?"

## Local Development

### Quick Setup (Node.js)
```bash
# 1. Install dependencies
npm install express cors dotenv openai

# 2. Create .env file
echo "OPENAI_API_KEY=your_api_key_here" > .env

# 3. Run server
node chatbot-server.mjs

# 4. Update API endpoint in src/components/Chatbot.tsx
# Change line: fetch("/api/chatbot", {
# To: fetch("http://localhost:3001/api/chatbot", {

# 5. Run frontend (new terminal)
npm run dev
```

## Files Created

| File | Purpose |
|------|---------|
| `src/components/Chatbot.tsx` | Chat UI widget |
| `src/data/chatbotKnowledge.ts` | Academy information |
| `api/chatbot.ts` | Vercel serverless API |
| `chatbot-server.mjs` | Standalone Node.js server |

## Customization

### Change ChatBot Welcome Message
File: `src/components/Chatbot.tsx` (line ~30)
```typescript
content: "👋 Welcome to Dalphina Academy! I'm here to help..."
```

### Add Academy Details
File: `src/data/chatbotKnowledge.ts`
```typescript
export const academyKnowledge = {
  // Add pricing, new courses, contact info, etc.
}
```

### Update System Prompt
File: `api/chatbot.ts` or `chatbot-server.mjs`
```javascript
const ACADEMY_CONTEXT = `You are...` // Edit this
```

## Deployment Options

| Option | Difficulty | Cost | Speed |
|--------|-----------|------|-------|
| Vercel | ⭐ Easy | Free | Instant |
| Railway | ⭐⭐ Medium | $5+/mo | 5 mins |
| Heroku | ⭐⭐ Medium | $7+/mo | 10 mins |
| Self-hosted | ⭐⭐⭐ Hard | Varies | 30 mins |

## Common Issues

| Issue | Solution |
|-------|----------|
| "API not found" | Check deployment status, verify API file exists |
| "API key not set" | Add OPENAI_API_KEY to environment variables |
| "No response" | Check OpenAI API status, verify API key valid |
| "High costs" | Use gpt-3.5-turbo, reduce max_tokens |

## Next Steps

1. [x] Setup complete!
2. [ ] Test chatbot
3. [ ] Monitor costs
4. [ ] Customize content
5. [ ] Gather feedback
6. [ ] Launch to users

## Full Documentation

See `CHATBOT_SETUP.md` for:
- Detailed setup instructions
- All deployment options
- Advanced customization
- Troubleshooting guide
- Security best practices

---

**Ready to deploy?** 🚀  
Start with Vercel for the fastest setup!
