import fetch from "node-fetch";

export const handler = async (event: any) => {
  // Only accept POST requests
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method not allowed" }),
    };
  }

  try {
    const { messages, userMessage } = JSON.parse(event.body || "{}");
    const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

    if (!OPENAI_API_KEY) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: "API key not configured" }),
      };
    }

    const ACADEMY_CONTEXT = `You are a helpful and enthusiastic chatbot assistant for Dalphina Academy, a leading handwriting improvement academy located in Devakottai, Sivagangai, Tamil Nadu, India.

ABOUT DALPHINA ACADEMY:
- Founded in 2022 with a mission to make beautiful handwriting accessible to every student
- Trained 100,000+ students across 50+ schools
- Located at: 54, Kamachi Amman Near, 1st Annasalai, Devakottai, Sivagangai-630 302
- Vision: To be the leading handwriting improvement academy in India, inspiring confidence through beautiful writing
- WhatsApp Contact: +91 9600800691
- Email: dalphinaacademy@gmail.com
- Phone: +91-9600800691

MAIN PROGRAM - IMPRESSIVE FONT+:
English Cursive Handwriting Program (6 days)
- Program Structure:
  1. Handwriting Test (Assessment of current writing)
  2. Alphabets Training (Capital & Small letters)
  3. Words Training (Correct word formation)
  4. Sentences Training (Flow & continuity)
  5. Improvement Sheet (Tracking progress)

METHODOLOGY:
- 4S's Technique: Slant, Size, Space, Shape
- Tri-Strokes Method: Pre-Strokes, Main Strokes, Post-Strokes
- Personalized one-on-one training where needed
- Progress tracking and feedback

BENEFITS OF DALPHINA:
- Beautiful, legible handwriting
- Increased confidence in writing
- Improved speed and neatness
- Professional presentation skills
- Tested methodology proven effective
- One-on-one attention

PRICING & ENROLLMENT:
- Contact via WhatsApp (+91 9600800691) for pricing details
- Classes available for all age groups
- Both online and classroom options
- Flexible scheduling
- Money-back guarantee if not satisfied

For any specific questions about pricing, enrollment, or custom programs, direct users to contact via WhatsApp or the Contact page.`;

    // Build message array with system context
    const messageArray = [
      {
        role: "system",
        content: ACADEMY_CONTEXT,
      },
      ...messages.map((m: any) => ({
        role: m.role,
        content: m.content,
      })),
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
        model: "gpt-3.5-turbo",
        messages: messageArray,
        temperature: 0.7,
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error("OpenAI API error:", error);
      return {
        statusCode: 500,
        body: JSON.stringify({
          error: "Failed to get response from OpenAI",
        }),
      };
    }

    const data: any = await response.json();
    const message = data.choices[0].message.content;

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    };
  } catch (error) {
    console.error("Chatbot error:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: "Internal server error",
        details: error instanceof Error ? error.message : "Unknown error",
      }),
    };
  }
};
