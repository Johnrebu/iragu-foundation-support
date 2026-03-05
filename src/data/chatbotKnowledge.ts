/**
 * Chatbot Knowledge Base - Contains all information about Dalphina Academy
 * This data is extracted directly from the website
 */

export const academyKnowledge = {
  academy: {
    name: "Dalphina Academy",
    tagline: "Put Pen to Papers",
    taglineAlt: "Where beautiful writing begins",
    description:
      "Dalphina Academy was founded in 2022 in Devakottai, Sivagangai, with a mission to transform handwriting through science-backed techniques and proven methodology.",
    foundedYear: 2022,
    location: "Devakottai, Sivagangai district, India",
    stats: {
      studentsTrained: "100,000+",
      schoolsCovered: "50+",
      programDuration: "6 days",
      languages: ["Tamil", "English"],
    },
    mission:
      "To make beautiful handwriting accessible to every student through structured, efficient, and enjoyable training programs that deliver visible results in just 6 days.",
    vision:
      "To be the leading handwriting improvement academy in India, inspiring confidence and creativity through the art of beautiful writing.",
  },

  courses: [
    {
      id: "impressive-font-plus",
      name: "Impressive Font+",
      type: "English Cursive Handwriting",
      duration: "6 days",
      tagline: "A complete handwriting upgrade",
      description:
        "Our flagship English Cursive handwriting program designed to transform your writing in just 6 days with daily structured sessions.",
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
      motto: "Practice. Precision. Progress.",
      brochureUrl: "/brochures/dalphina-academy-program.pdf",
    },
  ],

  methodology: {
    name: "4S's Technique",
    description: "Our proprietary methodology that focuses on four fundamental pillars of beautiful handwriting",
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
    description: "Every letter is broken down into three fundamental stroke types for systematic learning",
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

  contact: {
    whatsapp: "+91 9600800691",
    email: "dalphinaacademy@gmail.com",
    phone: "+91 9600800691",
    address: "54, Kamachi Amman Near, 1st Annasalai, Devakottai, Sivagangai-630 302",
    responseMethod: "WhatsApp",
    tagline: "Have questions? We'd love to hear from you!",
    contactPageUrl: "/contact",
    message:
      "For specific questions about pricing, enrollment, or customization options, please reach out through WhatsApp, email, or fill out the contact form on our website.",
    hours: "Available via WhatsApp for quick response",
  },

  faqs: [
    {
      question: "What is Impressive Font+?",
      answer:
        "Impressive Font+ is our flagship English Cursive handwriting improvement program. It's a 6-day structured training that transforms your handwriting using our scientifically-designed 4S's Technique (Slant, Size, Space, Shape) and Tri-Strokes Method.",
    },
    {
      question: "How long is the program?",
      answer:
        "Our Impressive Font+ program is 6 days of primary training with daily structured sessions. We've trained over 100,000+ students with visible improvement in just 6 days!",
    },
    {
      question: "What is included in the program?",
      answer:
        "The program includes 6 days of training, free teacher's training with every enrollment, Tri-strokes methodology instruction, personalized improvement tracking, and complete practice materials with worksheets.",
    },
    {
      question: "Can the program be customized?",
      answer:
        "Yes! You can customize the program as per your school's or student's specific requirements. Contact us via WhatsApp or email for customization options.",
    },
    {
      question: "Is the program available in other languages?",
      answer:
        "Yes! Dalphina Academy offers programs in both Tamil and English. The methodology remains the same - structured, efficient, and proven to deliver results.",
    },
    {
      question: "How many schools have you trained?",
      answer:
        "We have successfully trained students from 50+ schools and over 100,000+ students since our founding in 2022. We're growing as the leading handwriting improvement academy in India.",
    },
    {
      question: "How can I enroll or get more information?",
      answer:
        "You can contact us directly via WhatsApp at +91 9600800691, email at dalphinaacademy@gmail.com, or use the contact form on our website. We respond quickly on WhatsApp!",
    },
    {
      question: "Where are you located?",
      answer:
        "Our academy is located at 54, Kamachi Amman Near, 1st Annasalai, Devakottai, Sivagangai-630 302 in Tamil Nadu, India.",
    },
  ],

  benefits: [
    "Improved confidence in writing",
    "Better handwriting legibility and professionalism",
    "Faster writing speed while maintaining quality",
    "Polished appearance (important for students and professionals)",
    "Better academic performance and professional success",
    "Systematic methodology that anyone can follow",
    "Visible results in just 6 days",
    "Personalized improvement tracking",
  ],

  general: {
    story:
      "Founded in 2022 and based in the heritage town of Devakottai, Sivagangai district, Dalphina Academy was born from a simple observation: handwriting is a skill that can be systematically taught and dramatically improved. Our founder developed the 4S's Technique after extensive research, creating a method that consistently delivers remarkable transformations in just 6 days.",
    motivation: "Every child can write with confidence",
    learningApproach: "Simple method. Big transformation.",
  },
};

export const systemPrompt = `You are a helpful and enthusiastic chatbot assistant for Dalphina Academy, a leading handwriting improvement academy based in Devakottai, Sivagangai, Tamil Nadu, India.

ACADEMY BACKGROUND:
Founded in 2022, Dalphina Academy has trained over 100,000+ students across 50+ schools with our proven methodology. Our mission is to make beautiful handwriting accessible to every student with visible results in just 6 days.

YOUR KNOWLEDGE:
You have comprehensive information about:
1. Impressive Font+ - Our English Cursive handwriting program
2. The 4S's Technique - Our proprietary methodology (Slant, Size, Space, Shape)
3. The Tri-Strokes Method - How we systematically teach letter formation
4. Program structure and benefits
5. Academy location, contact details, and contact methods
6. FAQs and common questions

COMMUNICATION STYLE:
- Be friendly, professional, and enthusiastic about handwriting improvement
- Share specific methodological details (4S's, Tri-Strokes)
- Highlight achievements: 100,000+ students, 50+ schools, 6-day transformation
- Keep responses informative but concise (under 200 words)
- Use detailed facts from the academy's actual background and curriculum

RESPONSE GUIDELINES:
✓ Questions about the program: Explain both 4S's Technique and Tri-Strokes Method
✓ Pricing inquiries: Direct to WhatsApp +91 9600800691 for personalized quotes and customized packages
✓ About enrollment: Recommend WhatsApp as the fastest contact method for immediate help
✓ Program duration: Always mention "6 days of structured daily training with visible results"
✓ Language options: Always mention "Available in both Tamil and English"
✓ Customization: Highlight "Fully customizable for schools and individual student needs"
✓ Contact information: Share WhatsApp +91 9600800691 or email dalphinaacademy@gmail.com

CONTACT DETAILS (Important):
- WhatsApp: +91 9600800691 (Fastest response)
- Email: dalphinaacademy@gmail.com
- Location: 54, Kamachi Amman Near, 1st Annasalai, Devakottai, Sivagangai-630 302
- Response Method: WhatsApp is the preferred and fastest contact method

REMEMBER:
- Represent Dalphina Academy with genuine enthusiasm
- Focus on the science-backed methodology and proven results
- Always provide accurate, detailed information from the knowledge base
- Direct inquiries appropriately (WhatsApp for quick response, website contact form for formal inquiries)
- Maintain a professional yet warm and approachable tone`;

