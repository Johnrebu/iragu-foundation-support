// Complete Knowledge Base for Dalphina Academy Chatbot
// No API key needed - all responses come from this knowledge base

export const knowledgeBase = {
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

// Simple similarity scoring function
export function findBestMatch(userQuery: string): string {
  const query = userQuery.toLowerCase().trim();
  let bestMatch = null;
  let bestScore = 0;

  // Search through FAQs
  for (const faq of knowledgeBase.faqs) {
    // Check keywords
    for (const keyword of faq.keywords) {
      const keywordLower = keyword.toLowerCase();
      if (query.includes(keywordLower)) {
        const score = keywordLower.length; // Longer matches are better
        if (score > bestScore) {
          bestScore = score;
          bestMatch = faq.answer;
        }
      }
    }

    // Check question similarity (basic word overlap)
    const queryWords = query.split(" ");
    const questionWords = faq.question.toLowerCase().split(" ");
    let matchCount = 0;
    for (const word of queryWords) {
      if (questionWords.some((qw) => qw.includes(word) || word.includes(qw))) {
        matchCount++;
      }
    }
    if (matchCount > 0) {
      const score = matchCount * 2;
      if (score > bestScore) {
        bestScore = score;
        bestMatch = faq.answer;
      }
    }
  }

  // If no good match found, return general response
  if (!bestMatch || bestScore < 1) {
    return getDefaultResponse(query);
  }

  return bestMatch;
}

function getDefaultResponse(query: string): string {
  const lowerQuery = query.toLowerCase();

  // Check what domain the question is about
  if (
    lowerQuery.includes("who") ||
    lowerQuery.includes("about") ||
    lowerQuery.includes("history")
  ) {
    return `Dalphina Academy was founded in 2022 with a mission to make beautiful handwriting accessible to every student. We've trained over 100,000 students across 50+ schools. Our vision is to be the leading handwriting improvement academy in India. Contact us at +91 9600800691 for more details!`;
  }

  if (
    lowerQuery.includes("contact") ||
    lowerQuery.includes("reach") ||
    lowerQuery.includes("phone")
  ) {
    return `You can reach us through:\n📱 WhatsApp: +91 9600800691\n📧 Email: dalphinaacademy@gmail.com\n📍 Location: 54, Kamachi Amman Near, 1st Annasalai, Devakottai, Sivagangai-630 302`;
  }

  if (lowerQuery.includes("location") || lowerQuery.includes("address")) {
    return `We're located at: 54, Kamachi Amman Near, 1st Annasalai, Devakottai, Sivagangai-630 302. Contact us via WhatsApp (+91 9600800691) for directions and more details!`;
  }

  // Default fallback
  return `Great question! For more specific information, please contact us via:\n📱 WhatsApp: +91 9600800691\n📧 Email: dalphinaacademy@gmail.com\n\nOr visit our Contact page. We're here to help!`;
}
