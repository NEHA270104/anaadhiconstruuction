import { useState, useRef, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCommentDots, faXmark, faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  role: 'user' | 'bot';
  text: string;
}

const FAQ: { keywords: string[]; answer: string }[] = [
  {
    keywords: ['hello', 'hi', 'hey', 'namaste'],
    answer: 'Hello! Welcome to ANAADHI CONSTRUUCTION. How can I help you today? You can ask about our services, projects, contact details, or anything else!',
  },
  {
    keywords: ['service', 'services', 'what do you do', 'offer'],
    answer: 'We offer a wide range of construction services:\n\n🏠 Residential Construction\n🏢 Commercial Construction\n🏭 Industrial PEB Structures\n🔨 Renovation & Remodeling\n📐 Architecture & Design\n🛣️ Civil Engineering Work\n\nWould you like to know more about any specific service?',
  },
  {
    keywords: ['residential', 'house', 'home', 'bungalow', 'villa'],
    answer: 'We build high-quality residential properties including bungalows, villas, row houses, and apartments. From foundation to finishing, we handle every aspect with precision and care.',
  },
  {
    keywords: ['commercial', 'office', 'shop', 'mall'],
    answer: 'Our commercial construction services include office buildings, retail spaces, shopping complexes, and commercial complexes. We deliver modern, functional spaces designed for business success.',
  },
  {
    keywords: ['industrial', 'peb', 'factory', 'warehouse', 'steel structure'],
    answer: 'We specialize in Industrial PEB (Pre-Engineered Buildings) and steel structures including factories, warehouses, and industrial sheds. Fast construction with durable quality.',
  },
  {
    keywords: ['contact', 'phone', 'call', 'number', 'reach'],
    answer: 'You can reach us at:\n\n📞 Phone: +91 705 709 9595\n📧 Email: anaadhiconstruuction95@gmail.com\n📍 Location: Maharashtra, India\n📸 Instagram: @_anaadhi_construuction_\n\nWe\'re available all days from 9:00 AM to 9:00 PM!',
  },
  {
    keywords: ['email', 'mail'],
    answer: 'You can email us at anaadhiconstruuction95@gmail.com. We\'d love to hear about your project!',
  },
  {
    keywords: ['location', 'address', 'where', 'office', 'visit'],
    answer: 'We are located in Maharashtra, India. Feel free to visit us or contact us at +91 705 709 9595 to schedule a meeting.',
  },
  {
    keywords: ['timing', 'hours', 'time', 'open', 'working hours', 'available'],
    answer: 'We are open all 7 days a week!\n\n🕘 Monday to Sunday: 9:00 AM - 9:00 PM\n\nFeel free to reach out anytime during these hours.',
  },
  {
    keywords: ['founder', 'owner', 'who', 'ceo', 'director', 'nikhil'],
    answer: 'ANAADHI CONSTRUUCTION was founded by Er. Nikhil Nanabhau Tamhane, a certified civil engineer with extensive experience in residential, commercial, and industrial construction. His leadership drives our commitment to excellence.',
  },
  {
    keywords: ['quotation', 'quote', 'estimate', 'cost', 'price', 'rate', 'budget'],
    answer: 'We offer FREE quotations! Simply email your requirements to anaadhiconstruuction95@gmail.com and we\'ll provide a detailed, no-obligation quotation tailored to your needs. You can also call us at +91 705 709 9595.',
  },
  {
    keywords: ['project', 'portfolio', 'work', 'past work', 'completed'],
    answer: 'We have completed numerous projects including foundation work, structural frameworks, slab casting, column construction, steel structures, and multi-storey buildings. Visit our Projects page to see our full portfolio!',
  },
  {
    keywords: ['quality', 'standard', 'safety'],
    answer: 'Quality and safety are our top priorities. We follow rigorous quality checks at every stage of construction and adhere to all safety standards. Our team of certified engineers ensures every project meets the highest industry standards.',
  },
  {
    keywords: ['workflow', 'process', 'how', 'step'],
    answer: 'Our streamlined workflow includes:\n\n1️⃣ Site Visit - Comprehensive assessment\n2️⃣ Design & Planning - Detailed blueprints\n3️⃣ Agreement - Transparent contracts\n4️⃣ Construction - Quality execution\n5️⃣ Inspection - Rigorous quality checks\n6️⃣ Project Handover - Complete documentation',
  },
  {
    keywords: ['renovation', 'remodel', 'repair', 'modification'],
    answer: 'Yes! We offer renovation and remodeling services. Whether it\'s modernizing an old structure, adding new rooms, or complete interior renovation — we handle it all with expertise.',
  },
  {
    keywords: ['instagram', 'social', 'media', 'follow'],
    answer: 'Follow us on Instagram: @_anaadhi_construuction_\nhttps://www.instagram.com/_anaadhi_construuction_\n\nSee our latest projects and updates!',
  },
  {
    keywords: ['planning', 'contracting', 'supervision', 'about', 'company'],
    answer: 'ANAADHI CONSTRUUCTION is a trusted construction company specializing in Planning, Contracting & Supervision. We deliver top-quality residential, commercial, industrial, and civil engineering projects across Maharashtra, India.',
  },
  {
    keywords: ['thank', 'thanks', 'bye', 'goodbye'],
    answer: 'Thank you for reaching out to ANAADHI CONSTRUUCTION! If you have any more questions, feel free to ask. Have a great day! 🏗️',
  },
];

const DEFAULT_ANSWER = "I'm sorry, I didn't quite understand that. You can ask me about:\n\n• Our services\n• Contact details & location\n• Business hours\n• Quotation & pricing\n• Our workflow\n• Projects & portfolio\n\nOr call us directly at +91 705 709 9595!";

function getBotResponse(input: string): string {
  const lower = input.toLowerCase().trim();
  for (const faq of FAQ) {
    if (faq.keywords.some((kw) => lower.includes(kw))) {
      return faq.answer;
    }
  }
  return DEFAULT_ANSWER;
}

const QUICK_QUESTIONS = [
  'What services do you offer?',
  'How can I contact you?',
  'What are your working hours?',
  'Get a free quotation',
];

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', text: 'Hello! 👋 Welcome to ANAADHI CONSTRUUCTION. How can I help you today?' },
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { role: 'user', text: text.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTimeout(() => {
      const botMsg: Message = { role: 'bot', text: getBotResponse(text) };
      setMessages((prev) => [...prev, botMsg]);
    }, 500);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          if (open) {
            setMessages([{ role: 'bot', text: 'Hello! 👋 Welcome to ANAADHI CONSTRUUCTION. How can I help you today?' }]);
          }
          setOpen(!open);
        }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full gold-gradient shadow-lg flex items-center justify-center text-primary-foreground"
      >
        <FontAwesomeIcon icon={open ? faXmark : faCommentDots} className="text-xl" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] h-[500px] max-h-[70vh] bg-background border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="purple-gradient px-5 py-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <FontAwesomeIcon icon={faCommentDots} className="text-primary-foreground" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-primary-foreground text-sm">ANAADHI Assistant</h4>
                <p className="text-primary-foreground/60 text-xs font-body">Online • Ask us anything</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm font-body whitespace-pre-line ${
                      msg.role === 'user'
                        ? 'gold-gradient text-primary-foreground rounded-br-md'
                        : 'bg-muted text-foreground rounded-bl-md'
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              <div ref={endRef} />

              {/* Quick Questions (show only at start) */}
              {messages.length <= 1 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {QUICK_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      onClick={() => send(q)}
                      className="text-xs font-body px-3 py-1.5 rounded-full border border-primary/30 text-primary hover:bg-primary/10 transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-3 border-t border-border">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  send(input);
                }}
                className="flex gap-2"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2.5 rounded-full bg-muted text-foreground text-sm font-body placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/30"
                />
                <button
                  type="submit"
                  className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center text-primary-foreground shrink-0 hover:opacity-90 transition-opacity"
                >
                  <FontAwesomeIcon icon={faPaperPlane} className="text-sm" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
