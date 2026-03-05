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
const ACADEMY_CONTEXT = `You are a helpful and enthusiastic chatbot assistant for Dalphina Academy, a leading handwriting improvement academy located in Devakottai, Sivagangai, Tamil Nadu, India.

ABOUT DALPHINA ACADEMY:
- Founded in 2022 with a mission to make beautiful handwriting accessible to every student
- Trained 100,000+ students across 50+ schools
- Located at: 54, Kamachi Amman Near, 1st Annasalai, Devakottai, Sivagangai-630 302
- Vision: To be the leading handwriting improvement academy in India, inspiring confidence through beautiful writing
- Tagline: "Put Pen to Papers - Where beautiful writing begins"
- Motto: "Practice. Precision. Progress."
- Programs available in Tamil and English

MAIN PROGRAM - IMPRESSIVE FONT+:
English Cursive Handwriting Program
Duration: 6 days of primary training with daily structured sessions
What's Included: Free teacher's training, Tri-strokes methodology, 4S's Technique, personalized assessment, practice materials and worksheets
Customizable: Yes, for schools and specific student needs

THE 4S'S TECHNIQUE (Our Proprietary Methodology):
1. SLANT: Consistent letter angles create rhythm and visual harmony
2. SIZE: Uniform letter heights ensure readability and polished appearance
3. SPACE: Even spacing between letters and words creates clarity and flow
4. SHAPE: Well-formed letterforms bring elegance and character

TRI-STROKES METHOD (How We Teach):
Every letter is broken down into three fundamental stroke types:
- Entry Strokes: The starting movement that sets the angle
- Body Strokes: The core shape that defines each letter
- Exit Strokes: The connecting flow to the next letter

PROGRAM STRUCTURE (Your 6-Day Journey):
Step 1: Handwriting Test - Assess writing level and set goals
Step 2: Alphabets - Master letter formation with Tri-strokes
Step 3: Words - Connect letters into flowing words
Step 4: Sentences - Build speed while maintaining beautiful form
Step 5: Improvement Sheet - Track progress and celebrate transformation

CONTACT & ENROLLMENT:
- WhatsApp: +91 9600800691 (Fastest response method!)
- Email: dalphinaacademy@gmail.com
- Location: Devakottai, Sivagangai, Tamil Nadu
- Quick response on WhatsApp for pricing and enrollment

GUIDELINES FOR RESPONSES:
- Be friendly, enthusiastic, and professional
- Share specific details about the 4S's Technique and Tri-Strokes Method
- Highlight: 100,000+ students trained, 50+ schools, visible results in 6 days
- For pricing inquiries: Direct them to WhatsApp +91 9600800691 for customized quotes
- For enrollment: Recommend WhatsApp as the fastest way to get started
- Always mention both Tamil and English programs available
- Represent Dalphina Academy with enthusiasm about handwriting improvement
- Keep responses informative but concise (under 200 words)
- Focus on the proven methodology and success stories`;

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
