// Complete Knowledge Base for Dalphina Academy Chatbot
// No API key needed - all responses come from this knowledge base

const knowledgeBase = {
  academy: {
    name: "Dalphina Academy",
    description: "A leading handwriting improvement academy in India",
    founded: "2022",
    students: "100,000+",
    schools: "50+",
    location: "54, Kamachi Amman Near, 1st Annasalai, Devakottai, Sivagangai-630 302",
    vision: "To be the leading handwriting improvement academy in India, inspiring confidence through beautiful writing",
    mission: "Make beautiful handwriting accessible through 6-day training",
    tagline: "Put Pen to Papers - Where beautiful writing begins",
    motto: "Practice. Precision. Progress.",
  },
  contact: {
    whatsapp: "+91 9600800691",
    email: "dalphinaacademy@gmail.com",
    phone: "+91-9600800691",
  },
  faqs: [
    {
      question: "What is Impressive Font+?",
      keywords: ["impressive font", "course", "program", "what is"],
      answer:
        "Impressive Font+ is our main English Cursive Handwriting improvement program. It's a 6-day intensive training course designed to transform your handwriting into beautiful, legible cursive script. The program includes personalized assessment, alphabets training, words training, sentences training, and progress tracking.",
    },
    {
      question: "How long is the course?",
      keywords: ["duration", "how long", "days", "weeks", "timeline"],
      answer:
        "The Impressive Font+ course is 6 days long. It's an intensive program that covers handwriting assessment, alphabet training, word formation, sentence writing, and personalized improvement tracking.",
    },
    {
      question: "What is the methodology?",
      keywords: ["methodology", "technique", "method", "how do you teach", "approach"],
      answer:
        "We use two main methodologies:\n1. **4S's Technique**: Slant, Size, Space, Shape - focusing on four key aspects of beautiful handwriting\n2. **Tri-Strokes Method**: Pre-Strokes, Main Strokes, Post-Strokes - breaking down each letter's formation into manageable parts. This proven methodology has been tested and refined with thousands of students.",
    },
    {
      question: "What is the program structure?",
      keywords: ["program structure", "steps", "what will i learn", "curriculum"],
      answer:
        "The 5-step program structure is:\n1. **Handwriting Test** - Assessment of your current writing style\n2. **Alphabets Training** - Capital & small letters with proper formation\n3. **Words Training** - Correct word formation and connections\n4. **Sentences Training** - Flow, continuity, and natural writing\n5. **Improvement Sheet** - Tracking your progress and identifying areas for refinement",
    },
    {
      question: "How much does it cost?",
      keywords: ["price", "cost", "fee", "pricing", "charges", "how much"],
      answer:
        "Please contact us via WhatsApp at +91 9600800691 or email dalphinaacademy@gmail.com for current pricing. We offer flexible packages for different age groups and learning styles, both online and classroom options.",
    },
    {
      question: "Do you offer online classes?",
      keywords: ["online", "class", "lessons", "virtual"],
      answer:
        "Yes! We offer both online and classroom options. Contact us via WhatsApp (+91 9600800691) or email (dalphinaacademy@gmail.com) to discuss which format works best for you.",
    },
    {
      question: "What are the benefits of Dalphina?",
      keywords: ["benefits", "advantages", "why", "gain", "improve"],
      answer:
        "Benefits include:\n• Beautiful, legible handwriting\n• Increased confidence in writing\n• Improved writing speed and neatness\n• Professional presentation skills\n• Personalized one-on-one training\n• Progress tracking and feedback\n• Proven methodology tested with 100,000+ students",
    },
    {
      question: "How do I get started?",
      keywords: ["enroll", "join", "register", "sign up", "how to start", "get started"],
      answer:
        "Getting started is easy! Simply:\n1. WhatsApp us: +91 9600800691\n2. Email: dalphinaacademy@gmail.com\n3. Visit our Contact page for more information\n\nWe'll discuss your goals, answer your questions, and enroll you in the program that's right for you.",
    },
  ],
};

function findBestMatch(userQuery: string): string {
  const query = userQuery.toLowerCase().trim();
  let bestMatch = null;
  let bestScore = 0;

  if (query.length === 0) {
    return "Hello! How can I help you today? You can ask me about our courses, pricing, or anything else about Dalphina Academy.";
  }

  // Search through FAQs
  for (const faq of knowledgeBase.faqs) {
    let currentScore = 0;
    const queryWords = new Set(query.split(" "));

    // Check keywords
    for (const keyword of faq.keywords) {
      const keywordLower = keyword.toLowerCase();
      if (query.includes(keywordLower)) {
        // Higher score for exact keyword match
        currentScore += keywordLower.length * 2;
      }
    }

    // Check question similarity (word overlap)
    const questionWords = faq.question.toLowerCase().split(" ");
    for (const word of queryWords) {
      if (questionWords.includes(word)) {
        currentScore++;
      }
    }
    
    if (currentScore > bestScore) {
      bestScore = currentScore;
      bestMatch = faq.answer;
    }
  }

  // If no good match found, return general response
  if (!bestMatch || bestScore < 4) {
    return getDefaultResponse(query);
  }

  return bestMatch;
}

function getDefaultResponse(query: string): string {
  const lowerQuery = query.toLowerCase();

  // General contact and location inquiries
  if (
    lowerQuery.includes("contact") ||
    lowerQuery.includes("reach") ||
    lowerQuery.includes("phone") ||
    lowerQuery.includes("location") ||
    lowerQuery.includes("address")
  ) {
    return `You can reach us through:\n📱 WhatsApp: ${knowledgeBase.contact.whatsapp}\n📧 Email: ${knowledgeBase.contact.email}\n📍 Location: ${knowledgeBase.academy.location}`;
  }

  // General inquiries about the academy
  if (
    lowerQuery.includes("who") ||
    lowerQuery.includes("about") ||
    lowerQuery.includes("history") ||
    lowerQuery.includes("academy")
  ) {
    return `${knowledgeBase.academy.name} was founded in ${knowledgeBase.academy.founded} with a mission to make beautiful handwriting accessible to every student. We've trained over ${knowledgeBase.academy.students} students across ${knowledgeBase.academy.schools}+ schools. Our vision is to be the leading handwriting improvement academy in India.`;
  }

  // Greeting
  if (lowerQuery.includes("hello") || lowerQuery.includes("hi")) {
    return "Hello! How can I help you today? You can ask me about our courses, pricing, or anything else about Dalphina Academy.";
  }

  // Default fallback
  return `That's a great question! For the most accurate information, please contact us directly through:\n📱 WhatsApp: ${knowledgeBase.contact.whatsapp}\n📧 Email: ${knowledgeBase.contact.email}\nWe're always happy to help!`;
}

export const handler = async (event: any) => {
  // Only accept POST requests
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method not allowed" }),
    };
  }

  try {
    const { userMessage } = JSON.parse(event.body || "{}");

    if (!userMessage || typeof userMessage !== "string") {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Invalid request - userMessage required" }),
      };
    }

    // Get response from knowledge base (no API key needed!)
    const message = findBestMatch(userMessage);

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
