# 💰 Adding Pricing Information to Chatbot

## Overview

The chatbot currently directs users to contact you for pricing. Once you decide on pricing, here's how to add it to the chatbot knowledge base.

## Step 1: Define Your Pricing

Add pricing information to `src/data/chatbotKnowledge.ts`:

```typescript
export const academyKnowledge = {
  // ... existing code ...
  
  pricing: {
    note: "Our pricing varies based on your needs",
    courses: [
      {
        id: "impressive-font-plus",
        name: "Impressive Font+",
        basePrice: 5000,  // in INR (adjust for your currency)
        currency: "INR",
        duration: "6 days",
        description: "English cursive handwriting program",
        variants: [
          {
            name: "Individual Student",
            price: 5000,
            students: 1,
          },
          {
            name: "Small Group (5-10 students)",
            price: 3000,
            pricePerStudent: true,
            students: "5-10",
          },
          {
            name: "School Package (50+ students)",
            price: 2000,
            pricePerStudent: true,
            students: "50+",
            discount: "60%",
          },
        ],
        includes: [
          "6 days primary training",
          "Free teacher training",
          "Study materials",
          "Certificates",
        ],
      },
    ],
    contactForCustom: true,
    discountsForBulk: true,
  },

  contact: {
    tagline: "Have questions? We'd love to hear from you!",
    contactPageUrl: "/contact",
    message:
      "For specific pricing inquiries, custom packages, or large group discounts, please use our contact form.",
    email: "info@dalphina-academy.com",
    phone: "+91-XXXXXXXXXX",
  },
};
```

## Step 2: Update System Prompt

Update the system prompt in API files to include pricing guidance.

### For Vercel (`api/chatbot.ts`):

Find `ACADEMY_CONTEXT` and add:

```javascript
PRICING INFORMATION:
- Individual Student: ₹5,000
- Small Groups (5-10 students): ₹3,000 per student
- Schools/Large Groups (50+ students): ₹2,000 per student
- Custom packages available
- Payment plans available for schools

When asked about pricing:
- Provide the relevant price tier
- Mention bulk discounts
- Suggest contacting for custom quotes
- Be enthusiastic about enrollment!
```

### For Node.js Server (`chatbot-server.mjs`):

Find `ACADEMY_CONTEXT` and use the same update.

## Step 3: Example Responses for Different Scenarios

### Scenario 1: Individual Asking
**User:** "How much does the course cost?"

**Bot Response:**
"Great question! Our Impressive Font+ program for individual students is ₹5,000 for the complete 6-day training. This includes:
- Daily structured sessions
- Free teacher training
- Complete study materials
- Certificate of completion

For payment plans or any questions, please reach out through our Contact page!"

### Scenario 2: School Inquiry
**User:** "We're interested for our school with 100 students"

**Bot Response:**
"Excellent! We'd love to work with your school. For bulk enrollments of 50+ students, we offer special pricing at ₹2,000 per student (60% discount from individual rate). This includes:
- Customized curriculum
- Teacher training for your staff
- Progress tracking system
- Certificates for all students

Please contact us to discuss:
- Scheduling options
- Custom packages
- Payment terms
- Implementation timeline

Contact us through our Contact page and our team will provide a detailed proposal!"

### Scenario 3: Negotiation
**User:** "That's expensive, can you do better?"

**Bot Response:**
"I understand! Our pricing is designed to ensure quality instruction and materials. However, we do have flexible options:

✅ Group discounts (larger numbers = lower per-person cost)
✅ Payment plans for schools
✅ Custom packages for specific needs
✅ Seasonal promotions

Would you like to contact our team to discuss a package tailored to your budget? They can often create creative solutions like phased implementation or sponsorship opportunities."

## Step 4: Add FAQs to Knowledge Base

Update `src/data/chatbotKnowledge.ts`:

```typescript
export const academyKnowledge = {
  // ... existing code ...
  
  faqs: [
    {
      question: "What's included in the price?",
      answer: "6 days of training, teacher training, materials, tracking system, and certification.",
    },
    {
      question: "Do you offer discounts for groups?",
      answer: "Yes! Groups of 5+ get 40% off, and 50+ students get 60% off per-student pricing.",
    },
    {
      question: "Can we pay in installments?",
      answer: "For school enrollments, we offer flexible payment plans. Contact us for details.",
    },
    {
      question: "Are there any hidden costs?",
      answer: "No hidden costs! Everything is transparent. The price quoted includes all materials and training.",
    },
    {
      question: "Do you offer refunds?",
      answer: "We have a satisfaction guarantee. Please contact us for our refund policy.",
    },
  ],
};
```

## Step 5: Update System Prompt to Reference FAQs

Add to `ACADEMY_CONTEXT`:

```
FREQUENTLY ASKED QUESTIONS:
Q: What's included in the price?
A: 6 days training, teacher training, materials, tracking, certification

Q: Do you offer group discounts?
A: Yes - 40% off for 5-10 students, 60% off for 50+ students

Q: Payment plans available?
A: Yes, especially for school enrollments - contact us

Q: Hidden costs?
A: No - everything included in the quoted price

Always be ready to answer pricing questions clearly and positively!
```

## Step 6: Test Your Pricing

```bash
# Start the chatbot and ask:
# "How much is the program?"
# "We have 80 students, what's the cost?"
# "Do you have discounts?"
# "What's included in the price?"
```

## Currency Considerations

Update across files if needed:

**Indian Rupees (INR):**
```typescript
currency: "INR",
basePrice: 5000,
symbol: "₹"
```

**US Dollars (USD):**
```typescript
currency: "USD",
basePrice: 60,
symbol: "$"
```

**Euros (EUR):**
```typescript
currency: "EUR",
basePrice: 50,
symbol: "€"
```

## Dynamic Pricing Examples

### Based on Duration
```typescript
{
  name: "6-Day Program",
  price: 5000,
  duration: "6 days"
},
{
  name: "12-Day Program",
  price: 9000,
  duration: "12 days",
  discount: "25% off"
}
```

### Based on Intensity
```typescript
{
  name: "Standard Program",
  price: 5000,
  hoursPerDay: 2
},
{
  name: "Intensive Program",
  price: 8000,
  hoursPerDay: 4,
  discount: "Fast results"
}
```

## Payment Integration (Future)

When ready to add online payments:

```typescript
// Add payment gateway info
payment: {
  methods: ["upi", "credit_card", "bank_transfer"],
  gateways: ["razorpay", "stripe", "paypal"],
  currencies: ["INR", "USD"],
},
```

Then update chatbot to say:
"You can pay through our secure online portal using UPI, credit cards, or bank transfer."

## Common Pricing Objections & Responses

Add to system prompt to handle objections:

```
HANDLING PRICE OBJECTIONS:

"That's too expensive"
→ "Group discounts make it much more affordable! Plus you're investing in skills that last a lifetime."

"Can you do it cheaper?"
→ "Let's discuss your specific needs - we may have options or packages that work better for you."

"Other institutes charge less"
→ "Our proven methodology and results speak for themselves. We're the market leader with 100,000+ students."

"I need to think about it"
→ "Absolutely! Feel free to contact us anytime. We'd be happy to answer more questions."
```

## Updating Pricing

When prices change:
1. Update `src/data/chatbotKnowledge.ts`
2. Update `ACADEMY_CONTEXT` in API files
3. Update FAQ section
4. Test thoroughly

## Privacy Note

The chatbot doesn't collect pricing offer information. All serious inquiries should be directed to your contact form.

---

**Next Steps:**
1. Determine your pricing tiers
2. Add to `chatbotKnowledge.ts`
3. Update system prompts
4. Test with various pricing questions
5. Monitor feedback and adjust as needed

Good luck with your pricing strategy! 💰
