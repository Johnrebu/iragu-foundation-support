# 🤖 Dalphina Academy Chatbot Implementation Guide

## ✅ What's Been Implemented

Your website now has a fully functional AI chatbot that:
- Answers questions about the Impressive Font+ course
- Explains the 4S's Technique methodology
- Provides information about program structure and benefits
- Directs users to contact page for pricing and enrollment
- Maintains conversation history
- Provides a beautiful, responsive chat UI

## 📁 Files Created/Modified

### New Files

1. **`src/components/Chatbot.tsx`**
   - React component with modern chat UI
   - Floating chat widget in bottom-right corner
   - Message history and loading states
   - Auto-scrolling chat window

2. **`src/data/chatbotKnowledge.ts`**
   - Academy information database
   - Course details
   - Methodology descriptions
   - System prompt for AI

3. **`api/chatbot.ts`** (Vercel Serverless)
   - OpenAI API integration
   - Vercel Functions endpoint
   - Handles message processing

4. **`chatbot-server.mjs`** (Standalone Node.js)
   - Express.js server alternative
   - For local development
   - Can be deployed independently

5. **Documentation**
   - `CHATBOT_SETUP.md` - Detailed setup guide
   - `CHATBOT_QUICK_START.md` - Quick 5-minute setup
   - `.env.example` - Environment variables template

### Modified Files

1. **`src/App.tsx`**
   - Added Chatbot import
   - Added `<Chatbot />` component

## 🚀 Quick Deployment (Choose One)

### Option 1: Vercel (Recommended - Easiest) ⭐⭐⭐

```bash
# 1. Get OpenAI API Key
# Go to: https://platform.openai.com/api-keys

# 2. Push to GitHub (if not already)
git add .
git commit -m "Add chatbot implementation"
git push origin main

# 3. Go to https://vercel.com
# - Click "Import Project"
# - Select your GitHub repo
# - Add environment variable:
#   OPENAI_API_KEY = your_api_key_here
# - Deploy!

# Done! Your chatbot is live in ~1 minute
```

### Option 2: Local Development with Node.js

```bash
# 1. Install dependencies
npm install express cors dotenv openai

# 2. Create .env file
cp .env.example .env
# Edit .env and add your API key

# 3. Start the chatbot server
node chatbot-server.mjs

# 4. Update chatbot endpoint (temporary for testing)
# Edit src/components/Chatbot.tsx line 71
# Change: fetch("/api/chatbot",
# To: fetch("http://localhost:3001/api/chatbot",

# 5. In another terminal, run Vite
npm run dev

# 6. Visit http://localhost:8080 and test!
```

### Option 3: Railway.app (Good Alternative)

```bash
# 1. Create Railway account at https://railway.app

# 2. Create new project from GitHub repo

# 3. Add environment variable:
#    OPENAI_API_KEY = your_key

# 4. Railway auto-detects and deploys
# Done!
```

## 💬 How the Chatbot Works

```
User Input
    ↓
React Component (Chatbot.tsx)
    ↓
API Endpoint (/api/chatbot or http://localhost:3001/api/chatbot)
    ↓
OpenAI API + Academy Context
    ↓
AI Response
    ↓
Display in Chat Window
```

## 🎨 Customization Guide

### Change Welcome Message
**File:** `src/components/Chatbot.tsx` (line ~30)
```typescript
{
  id: "welcome",
  role: "assistant",
  content: "Your custom greeting here...",
  timestamp: new Date(),
}
```

### Change Chatbot Appearance
**File:** `src/components/Chatbot.tsx`

**Change button color:**
```typescript
isOpen
  ? "bg-red-500 hover:bg-red-600"              // Active color
  : "bg-primary hover:bg-primary/90"            // Inactive color
```

**Change chat window size:**
```typescript
className="w-96"           // Change to w-80, w-full, etc.
className="max-h-[600px]" // Change height
```

**Change position:**
```typescript
className="bottom-6 right-6"  // Change to bottom-10 left-6, etc.
```

### Update Academy Information
**File:** `src/data/chatbotKnowledge.ts`

Add new course:
```typescript
courses: [
  {
    id: "new-course",
    name: "New Course Name",
    duration: "5 days",
    // ... other fields
  }
]
```

### Update AI System Prompt
**File:** `api/chatbot.ts` or `chatbot-server.mjs`

The `ACADEMY_CONTEXT` variable contains the system prompt. Edit it to:
- Change tone or style
- Add new information
- Modify response guidelines

## 🔧 Configuration

### Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `OPENAI_API_KEY` | ✅ Yes | - | Your OpenAI API key |
| `PORT` | ❌ No | 3001 | Port for Node.js server |
| `NODE_ENV` | ❌ No | development | Environment type |

### OpenAI Models

Current: `gpt-3.5-turbo` (fast & affordable)

Options:
```javascript
"gpt-3.5-turbo"   // $0.0005/1K input tokens (recommended)
"gpt-4-turbo"     // $0.01/1K input tokens (more capable)
"gpt-4"           // Expensive but most powerful
```

To change: Edit `OPENAI_MODEL` in API files.

## 💰 Cost Estimation

**gpt-3.5-turbo pricing:**
- ~500 input tokens per conversation average
- ~200 output tokens per response

**Monthly costs:**
- 100 chats/day = ~$15-20/month
- 1000 chats/day = ~$150-200/month

**Monitor at:** https://platform.openai.com/account/billing/overview

## 🛡️ Security Checklist

✅ Best Practices:
- [ ] Add OpenAI API key to `.env.example` with dummy value
- [ ] Add `.env` to `.gitignore` (never commit real keys!)
- [ ] Use environment variables for API key
- [ ] Implement rate limiting for production
- [ ] Monitor API usage regularly
- [ ] Set billing limits in OpenAI dashboard

❌ Never:
- Don't commit API keys to GitHub
- Don't hardcode keys in code
- Don't share API keys in messages/chat
- Don't use old/revoked keys

## 🧪 Testing

### Test Locally
```bash
# 1. Start Node.js server
node chatbot-server.mjs

# 2. Start Vite app
npm run dev

# 3. Open http://localhost:8080
# 4. Click chat button, ask questions
```

### Test Deployment
```bash
# After deploying to Vercel/Railway/etc:
# 1. Visit your deployed site
# 2. Click chat button
# 3. Test with questions like:
#    - "What is Impressive Font+?"
#    - "How long is the program?"
#    - "Explain the 4S's Technique"
#    - "What is pricing?"
```

## 📊 Monitoring & Analytics

### Track Usage
In OpenAI dashboard: https://platform.openai.com/account/usage/overview

### Monitor Chatbot
- Check Vercel logs: https://vercel.com/dashboard
- Check Railway logs: https://railway.app/dashboard
- Monitor costs regularly

### Feedback Integration
Consider adding:
```typescript
// Simple feedback button
<button onClick={() => recordFeedback("helpful")}>👍 Helpful</button>
```

## 🐛 Troubleshooting

### Issue: Chatbot not appearing
**Solution:**
1. Check browser console for errors
2. Verify Chatbot component is imported in App.tsx
3. Clear browser cache

### Issue: API returns 404
**Solution:**
1. Verify deployment successful
2. Check file location:
   - Vercel: Should be in `/api/chatbot.ts`
   - Node.js: Server running on correct port
3. Verify environment variables set

### Issue: Slow responses
**Solution:**
1. Check OpenAI API status
2. Verify internet connection
3. Consider reducing max_tokens
4. Check API rate limits

### Issue: High costs
**Solution:**
1. Switch to gpt-3.5-turbo
2. Reduce context length
3. Implement response caching
4. Set billing limits

## 📚 Additional Resources

- **OpenAI API Docs:** https://platform.openai.com/docs
- **React Documentation:** https://react.dev
- **Vercel Deployment:** https://vercel.com/docs
- **Express.js Guide:** https://expressjs.com

## 🎯 Next Steps

1. **Get OpenAI API Key**
   - Visit https://platform.openai.com/api-keys

2. **Choose Deployment**
   - Recommended: Vercel (fastest setup)
   - Alternative: Railway, Heroku, or self-hosted

3. **Deploy**
   - Follow Quick Start guide above
   - Set environment variables

4. **Test**
   - Click chat button on your site
   - Ask questions about courses

5. **Customize**
   - Update academy information
   - Change welcome message
   - Adjust appearance

6. **Monitor**
   - Watch API costs
   - Gather user feedback
   - Iterate based on usage

## 🎓 Learning Resources

**Want to understand the code better?**

- **Chatbot Component:** Uses React hooks (useState, useRef, useEffect)
- **API Handlers:** Node.js/Express or Vercel Functions
- **OpenAI Integration:** Uses gpt-3.5-turbo model with system prompts
- **UI Framework:** Tailwind CSS + shadcn components

## 📞 Support

**Having issues?**
1. Check `CHATBOT_SETUP.md` for detailed guides
2. Review error messages in browser console
3. Check OpenAI API status
4. Verify environment variables

**Questions about the implementation?**
- Review code comments in each file
- Check React/Tailwind documentation
- Review OpenAI API documentation

---

## Summary

Your chatbot is ready to use! 

✅ **Frontend:** Complete and integrated
✅ **Backend:** Ready for deployment (choose Vercel or Node.js)
✅ **Documentation:** Comprehensive guides provided
✅ **Knowledge Base:** Academy info configured

**Next action:** Get OpenAI API key and deploy! 🚀
