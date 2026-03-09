type VercelRequest = any;
type VercelResponse = any;

type FAQ = {
  keywords: string[];
  answer: string;
};

const faqs: FAQ[] = [
  {
    keywords: ["impressive font", "course", "program", "what is"],
    answer:
      "Impressive Font+ is our 6-day English cursive handwriting program. It uses the 4S's Technique and Tri-strokes method with structured daily practice.",
  },
  {
    keywords: ["duration", "how long", "days", "timeline"],
    answer:
      "The core program is 6 days with guided training sessions and improvement tracking.",
  },
  {
    keywords: ["4s", "slant", "size", "space", "shape", "technique"],
    answer:
      "Our 4S's Technique focuses on Slant, Size, Space, and Shape to improve handwriting consistency, clarity, and neatness.",
  },
  {
    keywords: ["tri-strokes", "tristroke", "strokes", "method"],
    answer:
      "Tri-strokes breaks writing into entry strokes, body strokes, and exit strokes to help students write smoother and more consistently.",
  },
  {
    keywords: ["price", "cost", "fee", "pricing"],
    answer:
      "For current pricing, please contact us on WhatsApp at +91 9600800691. We share plans based on student or school requirements.",
  },
  {
    keywords: ["contact", "phone", "email", "whatsapp", "address", "location"],
    answer:
      "Contact Dalphina Academy: WhatsApp +91 9600800691, email dalphinaacademy@gmail.com, address 54, Kamachi Amman Near, 1st Annasalai, Devakottai, Sivagangai-630302.",
  },
  {
    keywords: ["language", "tamil", "english"],
    answer: "We offer handwriting programs in both Tamil and English.",
  },
  {
    keywords: ["enroll", "join", "admission", "register", "start"],
    answer:
      "To enroll, message us on WhatsApp at +91 9600800691. That is the fastest way to get started.",
  },
];

function getLocalResponse(userMessage: string): string {
  const query = userMessage.toLowerCase().trim();

  if (!query) {
    return "Welcome to Dalphina Academy. Ask me about courses, duration, methodology, pricing, or enrollment.";
  }

  for (const faq of faqs) {
    if (faq.keywords.some((keyword) => query.includes(keyword))) {
      return faq.answer;
    }
  }

  return "I can help with our 6-day handwriting program, 4S's Technique, Tri-strokes method, and enrollment. Contact us on WhatsApp +91 9600800691 for quick assistance.";
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    const userMessage = body?.userMessage;

    if (!userMessage || typeof userMessage !== "string") {
      return res.status(400).json({ error: "Invalid request body" });
    }

    return res.status(200).json({
      message: getLocalResponse(userMessage),
    });
  } catch (error) {
    console.error("Chatbot API error:", error);
    return res.status(200).json({
      message:
        "I can help with courses, methodology, and enrollment. Please ask your question again or contact +91 9600800691 on WhatsApp.",
    });
  }
}
