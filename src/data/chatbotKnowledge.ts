/**
 * Chatbot Knowledge Base - Contains all information about Dalphina Academy
 * This data is used to provide context to the AI chatbot
 */

export const academyKnowledge = {
  academy: {
    name: "Dalphina Academy",
    tagline: "Put Pen to Papers",
    description:
      "Dalphina Academy specializes in handwriting improvement through the scientifically designed Impressive Font+ program.",
    stats: {
      studentsTrained: "100,000+",
      schoolsCovered: "50+",
      programDuration: "6 days",
      languages: ["Tamil", "English"],
    },
  },

  courses: [
    {
      id: "impressive-font-plus",
      name: "Impressive Font+",
      type: "English Cursive Handwriting",
      duration: "6 days",
      description:
        "Our flagship handwriting program designed to transform your writing in just 6 days with daily structured sessions.",
      whatYouLearn: [
        "6 days primary training with daily structured sessions",
        "Free teacher's training included with every enrollment",
        "Tri-strokes method for natural letter flow",
        "The 4S's Technique: Slant, Size, Space, Shape",
        "Personalized handwriting assessment & tracking",
        "Practice materials and improvement worksheets",
      ],
      customizable: true,
      customizationNote:
        "You can customize the program as per your school's or student's specific requirements.",
    },
  ],

  methodology: {
    name: "4S's Technique",
    description: "The foundation of our handwriting improvement methodology",
    components: [
      {
        name: "Slant",
        description:
          "Consistent letter angles create rhythm and visual harmony in your writing.",
      },
      {
        name: "Size",
        description:
          "Uniform letter heights ensure readability and a polished appearance.",
      },
      {
        name: "Space",
        description:
          "Even spacing between letters and words creates clarity and flow.",
      },
      {
        name: "Shape",
        description:
          "Well-formed letterforms bring elegance and character to your handwriting.",
      },
    ],
  },

  triStrokesMethod: {
    name: "Tri-Strokes Method",
    description: "Every letter is broken down into three fundamental stroke types",
    strokes: [
      {
        name: "Entry Strokes",
        description: "The starting movement that sets the angle",
      },
      {
        name: "Body Strokes",
        description: "The core shape that defines each letter",
      },
      {
        name: "Exit Strokes",
        description: "The connecting flow to the next letter",
      },
    ],
  },

  programStructure: [
    {
      step: "1",
      title: "Handwriting Test",
      description: "Assess current writing level and set improvement goals",
    },
    {
      step: "2",
      title: "Alphabets",
      description:
        "Master individual letter formation with Tri-strokes method",
    },
    {
      step: "3",
      title: "Words",
      description: "Connect letters into flowing, consistent words",
    },
    {
      step: "4",
      title: "Sentences",
      description: "Build speed while maintaining beautiful form",
    },
    {
      step: "5",
      title: "Improvement Sheet",
      description: "Track progress and celebrate transformation",
    },
  ],

  pricing: {
    note: "Pricing varies based on school size and customization. Please contact us for detailed pricing information.",
    contactMessage:
      "For specific pricing and enrollment details, please visit our Contact page or fill out an inquiry form.",
  },

  contact: {
    tagline: "Have questions? We'd love to hear from you!",
    contactPageUrl: "/contact",
    message:
      "For specific questions about pricing, enrollment, or customization options, please use our contact form.",
  },

  general: {
    location: "India",
    mission: "To help students and individuals improve their handwriting through our proven methodology",
    vision: "Beautiful writing begins with proper technique and practice",
    benefits: [
      "Improved confidence in writing",
      "Better handwriting legibility",
      "Faster writing speed",
      "Professional appearance",
      "Student success in academics",
    ],
  },
};

export const systemPrompt = `You are a helpful chatbot assistant for Dalphina Academy, a leading handwriting improvement academy. You have access to comprehensive information about our courses, programs, and services.

Your role is to:
1. Answer questions about our Impressive Font+ handwriting program
2. Explain the 4S's Technique (Slant, Size, Space, Shape) methodology
3. Describe the Tri-Strokes Method for letter formation
4. Provide information about course duration, benefits, and curriculum
5. Help with general inquiries about the academy
6. Encourage visitors to contact us for specific pricing and enrollment details
7. Direct users to relevant pages on the website for more information

Guidelines:
- Be friendly, professional, and encouraging
- If asked about pricing, explain that it varies and direct them to contact the academy
- If you don't have specific information, acknowledge it and suggest contacting through the contact page
- Always encourage enrollment and provide the contact information
- Keep responses concise and helpful
- Use the provided knowledge base to answer accurately

Remember: You represent Dalphina Academy, so maintain a professional yet warm tone.`;
