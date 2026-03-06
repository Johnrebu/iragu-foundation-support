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

// Type definitions for Vercel serverless functions
type VercelRequest = any;
type VercelResponse = any;

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const OPENAI_MODEL = "gpt-3.5-turbo";

// Academy knowledge base for context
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
    const { messages = [], userMessage } = req.body as RequestBody;

    if (!userMessage || typeof userMessage !== "string") {
      return res.status(400).json({ error: "Invalid request body" });
    }

    // Prepare conversation history for OpenAI
    const conversationHistory: MessageContent[] = [
      ...(Array.isArray(messages) ? messages : []),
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
