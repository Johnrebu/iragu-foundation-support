# Dalphina Academy Chatbot - Setup Guide

This guide will help you set up and deploy the chatbot for Dalphina Academy's website.

## Overview

The chatbot implementation consists of:
- **Frontend**: React component with beautiful chat UI
- **Backend**: API endpoint to integrate with OpenAI
- **Knowledge Base**: Academy information for context

## Prerequisites

- OpenAI API Key (get one at https://platform.openai.com/api-keys)
- Node.js 16+ (for backend server)
- Deployed hosting platform (Vercel, Railway, Heroku, etc.)

## Quick Start - Vercel Deployment (Recommended)

### Step 1: Get OpenAI API Key

1. Visit https://platform.openai.com
2. Sign up or log in
3. Go to API Keys section
4. Create a new secret key
5. Copy the key safely

### Step 2: Deploy to Vercel

1. Push your code to GitHub
2. Go to https://vercel.com
3. Import your repository
4. Add environment variable in Vercel dashboard:
   - `OPENAI_API_KEY` = your-api-key-here
5. Deploy!

### Step 3: Test the Chatbot

Visit your deployed site and click the chat icon in the bottom right corner.

## Alternative Setups

### Option 1: Local Development with Node.js Server

```bash
# 1. Install dependencies
npm install express cors dotenv openai

# 2. Create .env file in project root
echo "OPENAI_API_KEY=your_api_key_here" > .env

# 3. Run the server
node chatbot-server.mjs

# 4. Update Chatbot.tsx API endpoint
# Change: /api/chatbot → http://localhost:3001/api/chatbot

# 5. Run your Vite app
npm run dev
```

### Option 2: Railway.app Deployment

```bash
# 1. Install Railway CLI
npm install -g railway

# 2. Login to Railway
railway login

# 3. Create new project
railway init

# 4. Add environment variable
railway variables:set OPENAI_API_KEY=your_api_key

# 5. Deploy
railway up
```

### Option 3: AWS Lambda + API Gateway

1. Install Serverless Framework: `npm install -g serverless`
2. Create Lambda function from `api/chatbot.ts`
3. Add environment variables
4. Update API endpoint in chatbot component

### Option 4: Self-Hosted (VPS/Dedicated Server)

```bash
# 1. SSH into your server
ssh user@your-server.com

# 2. Clone repository and setup
git clone your-repo
cd your-repo
npm install
npm install express cors dotenv openai

# 3. Create .env with API key
echo "OPENAI_API_KEY=your_api_key" > .env
echo "PORT=3001" >> .env

# 4. Run with PM2 (for persistence)
npm install -g pm2
pm2 start chatbot-server.mjs --name "dalphina-chatbot"

# 5. Setup reverse proxy (nginx)
# Point your domain to http://localhost:3001
```

## File Structure

```
project-root/
├── src/
│   ├── components/
│   │   └── Chatbot.tsx           # Chat UI component
│   ├── data/
│   │   └── chatbotKnowledge.ts  # Academy information
│   └── App.tsx                    # Updated with Chatbot
├── api/
│   └── chatbot.ts                # Vercel API endpoint
├── chatbot-server.mjs            # Standalone Node.js server
└── CHATBOT_SETUP.md             # This file
```

## Configuration

### Environment Variables

```env
# Required
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxx

# Optional
PORT=3001                          # For Node.js server (default: 3001)
NODE_ENV=production               # For Node.js server
```

### Customizing the Chatbot

#### Change:
Edit `/src/components/Chatbot.tsx`

**Appearance:**
- Colors: Update `bg-primary`, `bg-red-500` classes
- Size: Modify width (`w-96`) and height (`max-h-[600px]`)
- Position: Change `bottom-6 right-6` to position elsewhere

**Behavior:**
- Welcome message: Update the initial message in `useState`
- Response time: Adjust timeout values

#### Change API Context:
Edit `/src/data/chatbotKnowledge.ts` to add:
- New courses
- Updated pricing
- Different academy details
- New FAQ items

Then update `systemPrompt` and `ACADEMY_CONTEXT` in API handlers.

## Troubleshooting

### Issue: "API endpoint not found" error

**Solution:**
1. Check your deployment platform (Vercel, Railway, etc.)
2. Ensure API file is in correct location:
   - Vercel: `/api/chatbot.ts`
   - Node.js: `chatbot-server.mjs` running on correct port
3. Update chatbot component API endpoint if using custom backend

### Issue: "OPENAI_API_KEY not set" error

**Solution:**
1. Verify API key is set in environment variables
2. In Vercel: Check project settings > Environment Variables
3. In Node.js: Check .env file exists and is in root directory
4. Never commit .env file to GitHub!

### Issue: Chatbot not responding

**Solution:**
1. Check OpenAI API status: status.openai.com
2. Verify API key is active at https://platform.openai.com/api-keys
3. Check API quota/billing
4. Review API logs in OpenAI dashboard

### Issue: High costs

**Solution:**
1. Use `gpt-3.5-turbo` (cheaper than GPT-4)
2. Reduce `max_tokens` (currently 500)
3. Enable response caching if possible
4. Monitor API usage in OpenAI dashboard

## Security Best Practices

✅ DO:
- Store API key as environment variable
- Use `.env` locally, not in code
- Add `.env` to `.gitignore`
- Watch API usage limits
- Enable API request logging

❌ DON'T:
- Commit API key to GitHub
- Expose API key in frontend code
- Share API key in messages
- Use old/unused API keys

## Cost Estimation

- `gpt-3.5-turbo`: ~$0.0005 per 1K input tokens
- Average conversation: 500-1000 tokens
- Estimated cost: $0.0003-0.0005 per conversation

**Example:**
- 1,000 conversations/month = $0.30-0.50/month
- 10,000 conversations/month = $3.00-5.00/month

## Advanced Customization

### Using Different AI Model

Update model in API files:
```javascript
model: "gpt-4-turbo"  // More powerful but more expensive
model: "gpt-3.5-turbo" // Faster and cheaper
```

### Adding Chat History to Database

Implement local storage or database:
```typescript
// Save conversation
localStorage.setItem("chatHistory", JSON.stringify(messages));

// Load on return
const saved = localStorage.getItem("chatHistory");
```

### Rate Limiting

Add to prevent abuse:
```javascript
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
}));
```

## Support & Resources

- OpenAI Docs: https://platform.openai.com/docs
- Vercel Docs: https://vercel.com/docs
- Railway Docs: https://docs.railway.app
- React Docs: https://react.dev

## Next Steps

1. ✅ Install OpenAI API key
2. ✅ Deploy backend (Vercel recommended)
3. ✅ Test chatbot on production
4. ✅ Monitor costs and usage
5. ✅ Gather user feedback
6. ✅ Iterate and improve prompts

---

**Questions?** Contact Dalphina Academy or refer to the OpenAI API documentation.
