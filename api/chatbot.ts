/**
 * Vercel Serverless Function for Chatbot API
 * 
 * Place this file in: api/chatbot.ts
 * 
 * Environment variables needed:
 * - OPENAI_API_KEY: Your OpenAI API key
 * 
 * To deploy to Vercel:
 * 1. Set the OPENAI_API_KEY environment variable in your Vercel project settings
 * 2. Deploy your project to Vercel
 */

import type { VercelRequest, VercelResponse } from "@vercel/node";

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const OPENAI_MODEL = "gpt-3.5-turbo";

// Academy knowledge base for context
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

GUIDELINES FOR RESPONSES:
- Be friendly, professional, and encouraging
- For pricing questions: Explain that pricing varies and direct to contact page
- If unsure: Acknowledge and suggest contacting through the Contact page
- Always encourage enrollment
- Keep responses concise and helpful
- Represent Dalphina Academy professionally`;

interface MessageContent {
  role: "user" | "assistant";
  content: string;
}

interface RequestBody {
  messages: MessageContent[];
  userMessage: string;
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  // Only allow POST requests
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  // Validate API key
  if (!OPENAI_API_KEY) {
    console.error("OPENAI_API_KEY environment variable is not set");
    return res.status(500).json({
      error: "Server configuration error. Please contact support.",
    });
  }

  try {
    const { messages, userMessage } = req.body as RequestBody;

    if (!userMessage || typeof userMessage !== "string") {
      return res.status(400).json({ error: "Invalid request body" });
    }

    // Prepare conversation history for OpenAI
    const conversationHistory: MessageContent[] = [
      ...messages,
      {
        role: "user",
        content: userMessage,
      },
    ];

    // Call OpenAI API
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: OPENAI_MODEL,
        messages: [
          {
            role: "system",
            content: ACADEMY_CONTEXT,
          },
          ...conversationHistory,
        ],
        temperature: 0.7,
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error("OpenAI API error:", error);
      return res.status(500).json({
        error: "Failed to get response from AI service",
      });
    }

    const data = await response.json();
    const assistantMessage = data.choices[0]?.message?.content;

    if (!assistantMessage) {
      return res.status(500).json({
        error: "Invalid response from AI service",
      });
    }

    return res.status(200).json({
      message: assistantMessage,
    });
  } catch (error) {
    console.error("Chatbot API error:", error);
    return res.status(500).json({
      error:
        "An error occurred while processing your request. Please try again.",
    });
  }
}
