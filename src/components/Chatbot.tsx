import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Loader } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const CHATBOT_ENDPOINTS = ["/api/chatbot", "/.netlify/functions/chatbot"];
const USE_REMOTE_CHATBOT = import.meta.env.VITE_USE_REMOTE_CHATBOT === "true";

const LOCAL_FAQS: Array<{ keywords: string[]; answer: string }> = [
  {
    keywords: ["course", "program", "impressive font"],
    answer:
      "Impressive Font+ is our signature 6-day handwriting improvement program with structured practice and progress tracking.",
  },
  {
    keywords: ["duration", "how long", "days"],
    answer: "The core training is 6 days with daily structured sessions.",
  },
  {
    keywords: ["4s", "slant", "size", "space", "shape"],
    answer:
      "Our 4S's Technique focuses on Slant, Size, Space, and Shape to improve handwriting clarity and consistency.",
  },
  {
    keywords: ["tri", "strokes", "tri-strokes", "method"],
    answer:
      "Tri-strokes teaches letters through entry strokes, body strokes, and exit strokes for smoother cursive writing.",
  },
  {
    keywords: ["price", "cost", "fee", "pricing"],
    answer:
      "For updated pricing, please contact us on WhatsApp at +91 9600800691. We share the best package based on your requirement.",
  },
  {
    keywords: ["contact", "phone", "email", "address", "whatsapp"],
    answer:
      "You can reach Dalphina Academy on WhatsApp +91 9600800691 or email dalphinaacademy@gmail.com.",
  },
  {
    keywords: ["enroll", "join", "register", "admission"],
    answer:
      "To enroll, message us on WhatsApp at +91 9600800691. That is the fastest way to get started.",
  },
];

const getLocalChatReply = (userText: string) => {
  const query = userText.toLowerCase().trim();
  if (!query) {
    return "Ask me about our courses, duration, methodology, pricing, or enrollment.";
  }

  const match = LOCAL_FAQS.find((faq) => faq.keywords.some((k) => query.includes(k)));
  if (match) return match.answer;

  return "I can help with our 6-day course, 4S's Technique, Tri-strokes method, and enrollment. Ask me your question.";
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Welcome to Dalphina Academy! I'm here to answer your questions about our handwriting improvement programs, courses, and more. How can I help you today?",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      if (!USE_REMOTE_CHATBOT) {
        const localMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: getLocalChatReply(inputValue),
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, localMessage]);
        return;
      }

      const requestBody = JSON.stringify({
        userMessage: inputValue,
        messages: messages
          .filter((m) => m.id !== "welcome")
          .map((m) => ({ role: m.role, content: m.content })),
      });

      let response: Response | null = null;
      let lastError: string | null = null;
      for (const endpoint of CHATBOT_ENDPOINTS) {
        try {
          const attempt = await fetch(endpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: requestBody,
          });

          if (attempt.ok) {
            response = attempt;
            break;
          }

          lastError = `${endpoint} returned ${attempt.status}`;
          // Keep trying fallback endpoints for routing and backend failures.
          continue;
        } catch (networkError) {
          lastError = `${endpoint} network error`;
          if (USE_REMOTE_CHATBOT) {
            console.error("Chatbot endpoint network error:", networkError);
          }
        }
      }

      if (!response) {
        // Backend unavailable: respond from local knowledge base.
        const localMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: getLocalChatReply(inputValue),
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, localMessage]);
        return;
      }

      const data = await response.json();
      if (!data?.message || typeof data.message !== "string") {
        const localMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: getLocalChatReply(inputValue),
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, localMessage]);
        return;
      }

      // Add assistant message
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.message,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Chatbot error:", error);
      // Safety net: always answer locally instead of failing.
      const fallbackMessage: Message = {
        id: (Date.now() + 2).toString(),
        role: "assistant",
        content: getLocalChatReply(inputValue),
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, fallbackMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "fixed bottom-6 right-6 z-40 flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-all duration-300",
          isOpen
            ? "bg-red-500 hover:bg-red-600"
            : "bg-primary hover:bg-primary/90"
        )}
        aria-label="Toggle chatbot"
      >
        {isOpen ? (
          <X size={24} className="text-white" />
        ) : (
          <MessageCircle size={24} className="text-white" />
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-40 w-96 max-w-[calc(100vw-2rem)] rounded-2xl bg-white shadow-2xl flex flex-col max-h-[600px] border border-border/50">
          {/* Header */}
          <div className="gradient-candy-fusion text-white p-4 rounded-t-2xl flex items-center justify-between">
            <div>
              <h3 className="font-bold text-lg">Dalphina Academy</h3>
              <p className="text-sm text-white/90">Ask me anything about our courses</p>
            </div>
          </div>

          {/* Messages */}
          <div 
            className="flex-1 overflow-y-auto p-4 space-y-3"
            style={{ scrollBehavior: 'smooth' }}
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex gap-3 animate-in fade-in-0 slide-in-from-bottom-2",
                  message.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                {message.role === "assistant" && (
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-sm font-bold text-primary">DA</span>
                  </div>
                )}

                <div
                  className={cn(
                    "max-w-xs rounded-lg px-4 py-2 text-sm",
                    message.role === "user"
                      ? "bg-primary text-white rounded-br-none"
                      : "bg-muted text-foreground rounded-bl-none"
                  )}
                >
                  <p className="whitespace-pre-wrap">{message.content}</p>
                </div>

                {message.role === "user" && (
                  <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-sm font-bold text-gray-700">You</span>
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3 justify-start">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-bold text-primary">DA</span>
                </div>
                <div className="bg-muted rounded-lg rounded-bl-none px-4 py-3 flex gap-1">
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSendMessage}
            className="border-t border-border/50 p-4 flex gap-2"
          >
            <Input
              type="text"
              placeholder="Ask a question..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isLoading}
              className="flex-1 rounded-full"
            />
            <Button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              size="icon"
              className="rounded-full"
            >
              {isLoading ? (
                <Loader size={20} className="animate-spin" />
              ) : (
                <Send size={20} />
              )}
            </Button>
          </form>
        </div>
      )}
    </>
  );
};

export default Chatbot;

