/**
 * Standalone Node.js/Express Chatbot Server
 * 
 * To use this:
 * 1. Copy this file to the root of your project or a separate server directory
 * 2. Install dependencies: npm install express cors dotenv openai
 * 3. Create a .env file with: OPENAI_API_KEY=your_key_here
 * 4. Run: node chatbot-server.js
 * 5. Update your Chatbot component to call http://localhost:3001/api/chatbot
 * 
 * For production:
 * - Deploy to Heroku, Railway, Replit, or any Node.js hosting
 * - Set OPENAI_API_KEY and PORT environment variables
 * - Update the API endpoint in your Chatbot component
 */

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { OpenAI } from "openai";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: OPENAI_API_KEY,
});

// Middleware
app.use(cors());
app.use(express.json());

// Academy context for the system prompt
const ACADEMY_CONTEXT = `You are a helpful chatbot assistant for Dalphina Academy, a leading handwriting improvement academy.

ACADEMY INFORMATION:
- Name: Dalphina Academy
- Tagline: Put Pen to Papers
- Main Course: Impressive Font+ (English Cursive Handwriting)
- Duration: 6 days
- Students Trained: 100,000+
- Schools Covered: 50+
- Languages: Tamil and English

MAIN COURSE - IMPRESSIVE FONT+:
- 6 days primary training with daily structured sessions
- Free teacher's training included with every enrollment
- Teaches the Tri-strokes Method and 4S's Technique
- Includes personalized assessment and tracking
- Provides practice materials and worksheets
- Customizable for specific school/student requirements

METHODOLOGY:
1. 4S's Technique (Slant, Size, Space, Shape)
2. Tri-Strokes Method:
   - Entry Strokes: The starting movement that sets the angle
   - Body Strokes: The core shape that defines each letter
   - Exit Strokes: The connecting flow to the next letter

PROGRAM STRUCTURE (5 Steps):
1. Handwriting Test - Assess current level and set goals
2. Alphabets - Master letter formation
3. Words - Connect letters into flowing words
4. Sentences - Build speed with beautiful form
5. Improvement Sheet - Track progress

CONTACT INFO:
- For pricing and enrollment: Direct users to /contact page
- For general inquiries: Encourage reaching out through the website
- For customization: Suggest contacting the academy directly

GUIDELINES FOR RESPONSES:
- Be friendly, professional, and encouraging
- For pricing questions: Explain that pricing varies and direct to contact page
- If unsure: Acknowledge and suggest contacting through the Contact page
- Always encourage enrollment
- Keep responses concise and helpful (under 150 words)
- Represent Dalphina Academy professionally`;

// Chatbot API endpoint
app.post("/api/chatbot", async (req, res) => {
  try {
    const { messages, userMessage } = req.body;

    // Validate input
    if (!userMessage || typeof userMessage !== "string") {
      return res.status(400).json({ error: "Invalid request body" });
    }

    if (!OPENAI_API_KEY) {
      console.error("OPENAI_API_KEY is not set");
      return res.status(500).json({
        error: "Server configuration error. Please contact support.",
      });
    }

    // Build conversation history
    const conversationHistory = [
      ...messages,
      {
        role: "user",
        content: userMessage,
      },
    ];

    // Call OpenAI API
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: ACADEMY_CONTEXT,
        },
        ...conversationHistory,
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    const assistantMessage =
      response.choices[0]?.message?.content ||
      "I apologize, but I couldn't generate a response. Please try again.";

    res.json({
      message: assistantMessage,
    });
  } catch (error) {
    console.error("Chatbot API error:", error);
    res.status(500).json({
      error:
        "An error occurred while processing your request. Please try again.",
    });
  }
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "Dalphina Academy Chatbot" });
});

// Start server
app.listen(PORT, () => {
  console.log(`🤖 Dalphina Academy Chatbot Server is running on port ${PORT}`);
  console.log(
    `📝 API endpoint: http://localhost:${PORT}/api/chatbot (POST)`
  );
  console.log(`💚 Health check: http://localhost:${PORT}/health`);

  if (!OPENAI_API_KEY) {
    console.error(
      "⚠️  Warning: OPENAI_API_KEY environment variable is not set!"
    );
  }
});

export default app;
