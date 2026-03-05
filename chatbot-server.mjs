/**
 * Standalone Node.js/Express Chatbot Server
 * Local Knowledge Base Version (No API Key Required)
 * 
 * This chatbot uses a local knowledge base instead of OpenAI API
 * No API key needed - completely local and free to run!
 * 
 * To use this:
 * 1. Install dependencies: npm install express cors dotenv
 * 2. Run: node chatbot-server.mjs
 * 3. API endpoint: http://localhost:3001/api/chatbot (POST)
 */

import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Local Knowledge Base
const KNOWLEDGE_BASE = {
  academy: {
    name: "Dalphina Academy",
    tagline: "Put Pen to Papers - Where beautiful writing begins",
    founded: 2022,
    location: "Devakottai, Sivagangai, Tamil Nadu, India",
    students: "100,000+",
    schools: "50+",
    mission: "To make beautiful handwriting accessible to every student through structured, efficient, and enjoyable training programs that deliver visible results in just 6 days.",
  },

  program: {
    name: "Impressive Font+",
    type: "English Cursive Handwriting",
    duration: "6 days",
    description: "A complete handwriting upgrade with daily structured sessions",
    includes: [
      "6 days primary training with daily structured sessions",
      "Free teacher's training included",
      "Tri-strokes method for natural letter flow",
      "The 4S's Technique: Slant, Size, Space, Shape",
      "Personalized assessment & tracking",
      "Practice materials and worksheets",
    ],
  },

  methodology: {
    fourS: {
      name: "4S's Technique",
      slant: "Consistent letter angles create rhythm and visual harmony",
      size: "Uniform letter heights ensure readability and polished appearance",
      space: "Even spacing between letters and words creates clarity and flow",
      shape: "Well-formed letterforms bring elegance and character",
    },
    triStrokes: {
      name: "Tri-Strokes Method",
      entry: "The starting movement that sets the angle",
      body: "The core shape that defines each letter",
      exit: "The connecting flow to the next letter",
    },
  },

  programStructure: [
    "Step 1: Handwriting Test - Assess writing level and set goals",
    "Step 2: Alphabets - Master letter formation with Tri-strokes",
    "Step 3: Words - Connect letters into flowing words",
    "Step 4: Sentences - Build speed while maintaining beautiful form",
    "Step 5: Improvement Sheet - Track progress and celebrate transformation",
  ],

  contact: {
    whatsapp: "+91 9600800691",
    email: "dalphinaacademy@gmail.com",
    address: "54, Kamachi Amman Near, 1st Annasalai, Devakottai, Sivagangai-630 302",
    responseMethod: "WhatsApp (fastest response)",
  },

  faqs: [
    {
      question: ["impressive font", "course", "program"],
      answer: "Impressive Font+ is our flagship English Cursive handwriting program - a 6-day structured training that transforms your handwriting using our 4S's Technique (Slant, Size, Space, Shape) and Tri-Strokes Method. With daily sessions and free teacher training, you'll see visible improvement in just 6 days!",
    },
    {
      question: ["duration", "how long", "days"],
      answer: "Our Impressive Font+ program is 6 days of primary training with daily structured sessions. We've trained 100,000+ students with visible improvement in just 6 days!",
    },
    {
      question: ["included", "what's included", "includes"],
      answer: "The program includes: 6 days of training, free teacher's training, Tri-strokes methodology, personalized improvement tracking, and complete practice materials with worksheets.",
    },
    {
      question: ["customize", "customization", "custom"],
      answer: "Yes! You can customize the program for your school's or student's specific requirements. Contact us via WhatsApp at +91 9600800691 or email dalphinaacademy@gmail.com for customization options.",
    },
    {
      question: ["language", "tamil", "english"],
      answer: "Yes! Dalphina Academy offers programs in both Tamil and English. The methodology remains the same - structured, efficient, and proven to deliver results in both languages.",
    },
    {
      question: ["schools", "students", "trained", "100000"],
      answer: "We have successfully trained 100,000+ students across 50+ schools since our founding in 2022. We're the leading handwriting improvement academy in India!",
    },
    {
      question: ["enroll", "enrollment", "join", "how to contact"],
      answer: "You can contact us directly via:\n• WhatsApp: +91 9600800691 (Fastest response!)\n• Email: dalphinaacademy@gmail.com\n• Website contact form\n\nWe respond quickly on WhatsApp for pricing, enrollment, and any questions!",
    },
    {
      question: ["location", "address", "where"],
      answer: "Our academy is located at: 54, Kamachi Amman Near, 1st Annasalai, Devakottai, Sivagangai-630 302 in Sivagangai district, Tamil Nadu, India.",
    },
    {
      question: ["4s", "technique", "slant", "size", "space", "shape"],
      answer: "The 4S's Technique is our proprietary methodology with four pillars:\n\n• SLANT: Consistent letter angles create rhythm and harmony\n• SIZE: Uniform letter heights ensure readability and polish\n• SPACE: Even spacing between letters and words creates clarity\n• SHAPE: Well-formed letterforms bring elegance and character\n\nThese four elements work together to create beautiful, professional handwriting!",
    },
    {
      question: ["tri-strokes", "tristrokes", "method", "stroke"],
      answer: "The Tri-Strokes Method breaks down every letter into three fundamental parts:\n\n• ENTRY STROKES: The starting movement that sets the angle\n• BODY STROKES: The core shape that defines each letter\n• EXIT STROKES: The connecting flow to the next letter\n\nThis systematic approach makes learning letter formation simple and effective!",
    },
    {
      question: ["benefits", "improve", "improvement"],
      answer: "Benefits of Dalphina Academy training include:\n• Improved confidence in writing\n• Better handwriting legibility and professionalism\n• Faster writing speed while maintaining quality\n• Polished appearance (important for students & professionals)\n• Better academic and professional success\n• Visible results in just 6 days!",
    },
  ],
};

// Search function to find matching answers from knowledge base
function searchKnowledge(userMessage) {
  const lowerMessage = userMessage.toLowerCase();
  
  // Search through FAQs
  for (const faq of KNOWLEDGE_BASE.faqs) {
    // Check if any keyword in the question matches
    const keywords = faq.question;
    const hasMatch = keywords.some(keyword => 
      lowerMessage.includes(keyword) || 
      keyword.includes(lowerMessage.substring(0, Math.max(4, lowerMessage.split(" ")[0].length)))
    );
    
    if (hasMatch) {
      return faq.answer;
    }
  }
  
  // If no FAQ match, check for general keywords
  if (lowerMessage.includes("hi") || lowerMessage.includes("hello") || lowerMessage.includes("hey")) {
    return `👋 Welcome to Dalphina Academy! I'm here to answer your questions about our handwriting improvement programs.\n\nWe offer the Impressive Font+ 6-day English Cursive program with proven results for 100,000+ students. \n\nWhat would you like to know about our courses, methodology, pricing, or how to enroll?`;
  }

  // Default helpful response
  return `Thank you for your question! 😊\n\nDalphina Academy specializes in handwriting improvement through our Impressive Font+ program (6 days, visible results!) using the 4S's Technique and Tri-Strokes Method.\n\nYou can ask me about:\n• Our programs and what's included\n• The 4S's Technique and Tri-Strokes Method\n• Program duration and structure\n• How to enroll or get pricing\n• Our location and contact details\n• Languages (Tamil & English)\n\nFor personalized assistance, contact us on WhatsApp: +91 9600800691`;
}

// Chatbot API endpoint
app.post("/api/chatbot", async (req, res) => {
  try {
    const { messages = [], userMessage } = req.body;

    // Validate input
    if (!userMessage || typeof userMessage !== "string") {
      return res.status(400).json({ error: "Invalid request body" });
    }

    // Search for answer in knowledge base
    const answer = searchKnowledge(userMessage);

    res.json({
      message: answer,
    });
  } catch (error) {
    console.error("Chatbot error:", error);
    res.status(500).json({
      error: "An error occurred while processing your request. Please try again.",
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
  console.log(`📝 API endpoint: http://localhost:${PORT}/api/chatbot (POST)`);
  console.log(`💚 Health check: http://localhost:${PORT}/health`);
  console.log(`✨ Using local knowledge base - No API key required!`);
});

export default app;
