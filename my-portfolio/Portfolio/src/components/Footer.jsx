import { useState, useRef, useEffect } from "react";
import Bot from "lucide-react/dist/esm/icons/bot";
import Github from "lucide-react/dist/esm/icons/github";
import Linkedin from "lucide-react/dist/esm/icons/linkedin";
import Mail from "lucide-react/dist/esm/icons/mail";
import MessageCircle from "lucide-react/dist/esm/icons/message-circle";
import Send from "lucide-react/dist/esm/icons/send";
import User from "lucide-react/dist/esm/icons/user";
import X from "lucide-react/dist/esm/icons/x";
import Zap from "lucide-react/dist/esm/icons/zap";
import {
  ACHIEVEMENTS,
  CHATBOT_SUGGESTIONS,
  EXPERIENCE,
  NAV_ITEMS,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from "../data/portfolioData";

function getAssistantReply(message) {
  const lower = message.toLowerCase();

  if (
    lower.includes("intern") ||
    lower.includes("velora") ||
    lower.includes("inven8") ||
    lower.includes("experience") ||
    lower.includes("job") ||
    lower.includes("company")
  ) {
    const exp = EXPERIENCE[0];
    return `${PROFILE.shortName} is currently working as a ${exp.role} (${exp.badge}) at ${exp.company} in ${exp.location} (${exp.period}).\n\n${exp.summary}`;
  }

  if (
    lower.includes("skill") ||
    lower.includes("tech") ||
    lower.includes("stack")
  ) {
    const lines = SKILL_CATEGORIES.map(
      (cat) => `• ${cat.label}: ${cat.skills.map((s) => s.name).join(", ")}`
    );
    return `${PROFILE.shortName}'s core stack:\n${lines.join("\n")}`;
  }

  if (lower.includes("project") || lower.includes("work") || lower.includes("build")) {
    const lines = PROJECTS.map((p) => `• ${p.title} — ${p.tagline}`);
    return `Featured projects:\n${lines.join("\n")}`;
  }

  if (
    lower.includes("achievement") ||
    lower.includes("certificate") ||
    lower.includes("hackathon")
  ) {
    const lines = ACHIEVEMENTS.map((a) => `• ${a.title} (${a.issuer}, ${a.date})`);
    return `Achievements & certificates:\n${lines.join("\n")}`;
  }

  if (lower.includes("resume") || lower.includes("cv")) {
    return `You can view ${PROFILE.shortName}'s resume from the Resume button in the navbar or hero section, or reach out via ${PROFILE.email}.`;
  }

  if (
    lower.includes("contact") ||
    lower.includes("hire") ||
    lower.includes("email") ||
    lower.includes("reach") ||
    lower.includes("phone") ||
    lower.includes("number")
  ) {
    return `You can connect with ${PROFILE.shortName} via:\n• Email: ${PROFILE.email}\n• LinkedIn / GitHub links on the page\n• The Contact form or Schedule a Call modal above.`;
  }

  if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) {
    return `Hi! I'm ${PROFILE.shortName}'s assistant. Ask me about his internship at Velora, projects, skills, or how to connect.`;
  }

  return `I can help you explore ${PROFILE.name}'s portfolio! Try asking about his current internship, skills, projects, achievements, or contact email.`;
}

export default function Footer() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      text: `Hi! I'm ${PROFILE.shortName}'s assistant. Ask me about his work at Velora, projects, skills, or how to get in touch.`,
      isBot: true,
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    setMessages((prev) => [...prev, { text: trimmed, isBot: false }]);
    setInputMessage("");
    setIsTyping(true);

    setTimeout(() => {
      const reply = getAssistantReply(trimmed);
      setMessages((prev) => [...prev, { text: reply, isBot: true }]);
      setIsTyping(false);
    }, 450);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(inputMessage);
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <footer className="relative bg-[#faf8f4] dark:bg-[#050508] border-t border-[#c9a25d]/20">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#e5c07b] to-[#8a621f] text-[#0b0b0f] text-xs font-bold flex items-center justify-center">
                  {PROFILE.initials}
                </span>
                <span className="font-bold text-slate-900 dark:text-[#f8f5ef]">
                  {PROFILE.name}
                </span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-xs">
                Founding Full-Stack Developer Intern at Velora (Inven8
                Technologies). Building end-to-end web products with precision.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9a6f25] dark:text-[#d9b26f] mb-4">
                Navigate
              </h3>
              <ul className="grid grid-cols-2 gap-y-2 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => scrollTo(item.id)}
                      className="text-slate-600 dark:text-slate-400 hover:text-[#9a6f25] dark:hover:text-[#e5c07b] transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9a6f25] dark:text-[#d9b26f] mb-4">
                Connect
              </h3>
              <div className="flex items-center gap-3 mb-4">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-full luxury-card text-slate-700 dark:text-slate-300 hover:text-[#9a6f25] dark:hover:text-[#e5c07b] flex items-center justify-center transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-full luxury-card text-slate-700 dark:text-slate-300 hover:text-[#9a6f25] dark:hover:text-[#e5c07b] flex items-center justify-center transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email"
                  className="w-10 h-10 rounded-full luxury-card text-slate-700 dark:text-slate-300 hover:text-[#9a6f25] dark:hover:text-[#e5c07b] flex items-center justify-center transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Golden-I, Techzone 4, Greater Noida, UP
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-[#c9a25d]/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
            <p>Crafted with React, React Spring &amp; Tailwind CSS.</p>
          </div>
        </div>
      </footer>

      {/* Floating Portfolio Assistant */}
      <div className="fixed bottom-5 right-5 z-40">
        {isChatOpen && (
          <div className="mb-3 w-[calc(100vw-2.5rem)] max-w-sm h-[28rem] bg-[#faf8f4] dark:bg-[#0d0d13] border border-[#c9a25d]/30 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
            <div className="p-4 flex items-center justify-between bg-gradient-to-r from-[#1c160d] via-[#13110e] to-[#2c2112] border-b border-[#c9a25d]/25 text-[#f8f5ef]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#c9a25d]/20 border border-[#c9a25d]/40 text-[#f0d59b] flex items-center justify-center">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold">Portfolio Assistant</h3>
                  <p className="text-xs text-[#d9b26f]">Ask about {PROFILE.shortName}</p>
                </div>
              </div>
              <button
                onClick={() => setIsChatOpen(false)}
                aria-label="Close assistant"
                className="p-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#faf8f4]/70 dark:bg-[#07070a]/70">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex gap-2 ${
                    msg.isBot ? "justify-start" : "justify-end"
                  }`}
                >
                  {msg.isBot && (
                    <div className="w-6 h-6 rounded-full bg-[#c9a25d] text-[#0b0b0f] flex items-center justify-center shrink-0 mt-1">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                  )}
                  <div
                    className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                      msg.isBot
                        ? "bg-white dark:bg-[#14141c] text-slate-800 dark:text-[#f4f1ea] border border-[#c9a25d]/20"
                        : "bg-gradient-to-r from-[#e5c07b] to-[#c9a25d] text-[#0b0b0f] font-medium"
                    }`}
                  >
                    {msg.text}
                  </div>
                  {!msg.isBot && (
                    <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center shrink-0 mt-1">
                      <User className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-2 justify-start">
                  <div className="w-6 h-6 rounded-full bg-[#c9a25d] text-[#0b0b0f] flex items-center justify-center shrink-0">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                  <div className="bg-white dark:bg-[#14141c] border border-[#c9a25d]/20 px-3.5 py-2.5 rounded-2xl flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-[#c9a25d] rounded-full animate-bounce" />
                    <span
                      className="w-1.5 h-1.5 bg-[#c9a25d] rounded-full animate-bounce"
                      style={{ animationDelay: "0.12s" }}
                    />
                    <span
                      className="w-1.5 h-1.5 bg-[#c9a25d] rounded-full animate-bounce"
                      style={{ animationDelay: "0.24s" }}
                    />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            <div className="px-3 pt-2 pb-1 flex flex-wrap gap-1.5 bg-[#faf8f4] dark:bg-[#0d0d13] border-t border-[#c9a25d]/15">
              {CHATBOT_SUGGESTIONS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendMessage(chip)}
                  className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#c9a25d]/10 border border-[#c9a25d]/25 text-slate-800 dark:text-[#e8e3d8] hover:bg-[#c9a25d] hover:text-[#0b0b0f] transition-colors cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="p-3 flex items-center gap-2 bg-[#faf8f4] dark:bg-[#0d0d13]"
            >
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask a question..."
                disabled={isTyping}
                className="flex-1 px-3.5 py-2 rounded-xl bg-white dark:bg-[#14141c] border border-[#c9a25d]/20 text-slate-900 dark:text-[#f4f1ea] placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a25d]/40"
              />
              <button
                type="submit"
                disabled={!inputMessage.trim() || isTyping}
                aria-label="Send message"
                className="w-9 h-9 rounded-xl bg-gradient-to-r from-[#e5c07b] to-[#c9a25d] disabled:opacity-40 text-[#0b0b0f] flex items-center justify-center transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        <button
          onClick={() => setIsChatOpen((prev) => !prev)}
          aria-label={isChatOpen ? "Close assistant" : "Open assistant"}
          className="relative w-14 h-14 rounded-full bg-gradient-to-br from-[#f0d59b] via-[#d9b26f] to-[#9a6f25] text-[#0b0b0f] shadow-xl shadow-[#c9a25d]/30 hover:scale-105 transition-transform flex items-center justify-center cursor-pointer"
        >
          {isChatOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <MessageCircle className="w-6 h-6" />
          )}
          {!isChatOpen && (
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#0b0b0f] border border-[#e5c07b] text-[#e5c07b] flex items-center justify-center shadow">
              <Zap className="w-3 h-3" />
            </span>
          )}
        </button>
      </div>
    </>
  );
}
