import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, RotateCcw, Send, X } from 'lucide-react';
import { ChatbotService, ChatLink, ChatReply } from '../../services/chatbotService';
import { LogoMark } from '../Logo/Logo';
import { WHATSAPP_URL } from '../../data/company';
import { trackEvent } from '../../utils/analytics';

interface Message {
  id: number;
  type: 'user' | 'bot';
  content: string;
  links?: ChatLink[];
}

type LeadStage = 'idle' | 'build' | 'timeline' | 'budget' | 'done';

interface Lead {
  build: string;
  timeline: string;
  budget: string;
}

const QUICK_ACTIONS: { label: string; to?: string; external?: boolean; action?: 'lead' }[] = [
  { label: 'AI agents', to: '/services/ai-agents' },
  { label: 'Pricing and ROI', to: '/pricing' },
  { label: 'Build my agent', to: '/#builder' },
  { label: 'Book a call', to: 'https://calendly.com/brijtech2025/30min', external: true },
  { label: 'WhatsApp us', to: WHATSAPP_URL, external: true },
  { label: 'Start a project', action: 'lead' },
];

const TIMELINES = ['As soon as possible', '1 to 3 months', '3 to 6 months', 'Just exploring'];
const BUDGETS = ['Under $8,000', '$8,000 to $15,000', '$15,000 to $50,000', 'Over $50,000', 'Not sure yet'];

let nextId = 1;

const Chatbot: React.FC = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showTeaser, setShowTeaser] = useState(false);
  const [leadStage, setLeadStage] = useState<LeadStage>('idle');
  const [lead, setLead] = useState<Lead>({ build: '', timeline: '', budget: '' });
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const greeted = useRef(false);

  const push = useCallback((type: 'user' | 'bot', content: string, links?: ChatLink[]) => {
    setMessages((prev) => [...prev, { id: nextId++, type, content, links }]);
  }, []);

  const botReply = useCallback(
    (r: ChatReply) => {
      setIsTyping(true);
      window.setTimeout(() => {
        setIsTyping(false);
        push('bot', r.text, r.links);
        setSuggestions(r.suggestions);
      }, 450);
    },
    [push],
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isTyping, leadStage]);

  useEffect(() => {
    if (sessionStorage.getItem('bt_chat_seen')) return;
    const show = window.setTimeout(() => setShowTeaser(true), 2500);
    const hide = window.setTimeout(() => setShowTeaser(false), 11000);
    sessionStorage.setItem('bt_chat_seen', '1');
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, []);

  const openChat = () => {
    setIsOpen(true);
    setShowTeaser(false);
    if (!greeted.current) {
      greeted.current = true;
      botReply(ChatbotService.greeting());
    }
    window.setTimeout(() => inputRef.current?.focus(), 350);
  };

  const restart = () => {
    setMessages([]);
    setSuggestions([]);
    setLeadStage('idle');
    setLead({ build: '', timeline: '', budget: '' });
    greeted.current = true;
    botReply(ChatbotService.greeting());
  };

  const goTo = (link: ChatLink) => {
    if (link.to.includes('calendly.com')) trackEvent('booking_click', { source: 'chatbot' });
    if (link.external) {
      window.open(link.to, '_blank', 'noopener,noreferrer');
      return;
    }
    setIsOpen(false);
    if (link.to.includes('#')) {
      const [path, hash] = link.to.split('#');
      navigate(path || '/');
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      navigate(link.to);
      window.scrollTo({ top: 0 });
    }
  };

  const startLead = () => {
    push('user', 'Start a project');
    setLeadStage('build');
    setSuggestions([]);
    botReply({
      text: 'Three quick questions and I will draft your brief. First: what do you want to build or automate? A sentence is enough.',
      links: [],
      suggestions: [],
    });
  };

  const finishLead = (finalLead: Lead) => {
    setLeadStage('done');
    trackEvent('chat_lead', { source: 'chatbot' });
    const summary = `Project brief from chat. Build: ${finalLead.build}. Timeline: ${finalLead.timeline}. Budget: ${finalLead.budget}.`;
    botReply({
      text: `Here is your brief. Build: ${finalLead.build}. Timeline: ${finalLead.timeline}. Budget: ${finalLead.budget}. Send it to the team and we reply within 1 business day. Nothing is sent until you submit the contact form.`,
      links: [{ label: 'Send this to BrijTech', to: `/contact?message=${encodeURIComponent(summary)}` }],
      // conversion: lead brief completed in chat
      suggestions: ['What does it cost?', 'Book a call'],
    });
  };

  const handleLeadAnswer = (answer: string) => {
    push('user', answer);
    if (leadStage === 'build') {
      setLead((l) => ({ ...l, build: answer }));
      setLeadStage('timeline');
      botReply({ text: 'Got it. What timeline are you working to?', links: [], suggestions: [] });
    } else if (leadStage === 'timeline') {
      setLead((l) => ({ ...l, timeline: answer }));
      setLeadStage('budget');
      botReply({ text: 'Last one: what budget range should we scope to?', links: [], suggestions: [] });
    } else if (leadStage === 'budget') {
      const finalLead = { ...lead, budget: answer };
      setLead(finalLead);
      finishLead(finalLead);
    }
  };

  const send = async (raw?: string) => {
    const text = (raw ?? inputValue).trim();
    if (!text || isTyping) return;
    setInputValue('');
    if (leadStage === 'build' || leadStage === 'timeline' || leadStage === 'budget') {
      handleLeadAnswer(text);
      return;
    }
    if (text.toLowerCase() === 'start a project') {
      startLead();
      return;
    }
    push('user', text);
    setSuggestions([]);
    setIsTyping(true);
    const r = await ChatbotService.generateResponse(text);
    window.setTimeout(() => {
      setIsTyping(false);
      push('bot', r.text, r.links);
      setSuggestions(r.suggestions);
    }, 450);
  };

  const leadOptions = leadStage === 'timeline' ? TIMELINES : leadStage === 'budget' ? BUDGETS : [];

  return (
    <>
      <motion.button
        type="button"
        onClick={() => (isOpen ? setIsOpen(false) : openChat())}
        aria-label={isOpen ? 'Close BrijTech assistant' : 'Open BrijTech assistant'}
        aria-expanded={isOpen}
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-ink bg-ink shadow-[6px_6px_0_0_#ff6a13] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal md:bottom-6 md:right-6 md:h-16 md:w-16"
        whileTap={{ scale: 0.95 }}
      >
        {isOpen ? <X className="h-6 w-6 text-paper" /> : <LogoMark variant="paper" size={32} animate="idle" />}
      </motion.button>

      {!isOpen && showTeaser && (
        <button
          type="button"
          onClick={openChat}
          className="fixed bottom-24 right-6 z-40 hidden max-w-xs border border-ink bg-paper p-3 text-left shadow-[6px_6px_0_0_#111111] md:block"
        >
          <span className="font-kicker text-[10px] uppercase tracking-[0.18em] text-signal">BrijTech assistant</span>
          <span className="mt-1 block text-sm text-ink">Need help scoping your project? Ask about agents, pricing or timelines.</span>
        </button>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.section
            role="dialog"
            aria-label="BrijTech assistant"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 right-4 z-40 flex h-[min(620px,calc(100dvh-8rem))] w-[calc(100vw-2rem)] max-w-96 flex-col overflow-hidden border border-ink bg-paper shadow-[8px_8px_0_0_#111111] md:right-6"
          >
            <header className="flex items-center justify-between bg-ink px-4 py-3 text-paper">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center p-1">
                  <LogoMark variant="paper" size={26} animate="idle" />
                </span>
                <span>
                  <span className="block font-display text-[15px] font-bold leading-tight">BrijTech assistant</span>
                  <span className="block font-kicker text-[10px] uppercase tracking-[0.18em] text-paper/60">
                    Agents · Pricing · Process
                  </span>
                </span>
              </div>
              <span className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={restart}
                  aria-label="Restart conversation"
                  className="p-2 text-paper/70 transition-colors hover:text-signal focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close assistant"
                  className="p-2 text-paper/70 transition-colors hover:text-signal focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
                >
                  <X className="h-4 w-4" />
                </button>
              </span>
            </header>

            <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4" aria-live="polite">
              {messages.map((message) =>
                message.type === 'user' ? (
                  <div key={message.id} className="flex justify-end">
                    <p className="max-w-[85%] whitespace-pre-wrap bg-ink px-3.5 py-2.5 text-sm leading-relaxed text-paper">
                      {message.content}
                    </p>
                  </div>
                ) : (
                  <div key={message.id} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center p-0.5">
                      <LogoMark variant="ink" size={20} />
                    </span>
                    <div className="max-w-[85%]">
                      <p className="whitespace-pre-wrap border border-ink/15 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-ink">
                        {message.content}
                      </p>
                      {message.links && message.links.length > 0 && (
                        <span className="mt-2 flex flex-wrap gap-1.5">
                          {message.links.map((link) => (
                            <button
                              key={link.label}
                              type="button"
                              onClick={() => goTo(link)}
                              className="inline-flex items-center gap-1 border border-ink bg-paper px-2.5 py-1.5 font-kicker text-[11px] font-medium uppercase tracking-[0.08em] text-ink transition-colors hover:bg-signal focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
                            >
                              {link.label}
                              <ArrowUpRight className="h-3 w-3" />
                            </button>
                          ))}
                        </span>
                      )}
                    </div>
                  </div>
                ),
              )}

              {isTyping && (
                <div className="flex items-start gap-2.5" aria-label="Assistant is typing">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center p-0.5">
                    <LogoMark variant="ink" size={20} animate="idle" />
                  </span>
                  <span className="flex items-center gap-1 border border-ink/15 bg-white px-3.5 py-3">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="h-1.5 w-1.5 bg-signal"
                        animate={{ opacity: [0.25, 1, 0.25] }}
                        transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.18 }}
                      />
                    ))}
                  </span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="border-t border-ink/15 px-4 py-3">
              {leadOptions.length > 0 ? (
                <div className="mb-3">
                  <p className="mb-2 font-kicker text-[10px] uppercase tracking-[0.18em] text-ink/50">Pick one, or type your own</p>
                  <div className="flex flex-wrap gap-1.5">
                    {leadOptions.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => handleLeadAnswer(option)}
                        className="border border-ink/30 px-2.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-signal focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              ) : messages.length <= 2 && leadStage === 'idle' ? (
                <div className="mb-3">
                  <p className="mb-2 font-kicker text-[10px] uppercase tracking-[0.18em] text-ink/50">Quick actions</p>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_ACTIONS.map((action) => (
                      <button
                        key={action.label}
                        type="button"
                        onClick={() =>
                          action.action === 'lead'
                            ? startLead()
                            : goTo({ label: action.label, to: action.to as string, external: action.external })
                        }
                        className="inline-flex items-center gap-1 border border-ink/30 px-2.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-signal focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
                      >
                        {action.label}
                        <ArrowUpRight className="h-3 w-3" />
                      </button>
                    ))}
                  </div>
                </div>
              ) : suggestions.length > 0 ? (
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      className="border border-ink/30 px-2.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-signal focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              ) : null}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  send();
                }}
                className="flex gap-2"
              >
                <label htmlFor="bt-chat-input" className="sr-only">
                  Message the BrijTech assistant
                </label>
                <input
                  id="bt-chat-input"
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={leadStage === 'build' ? 'What do you want to build?' : 'Ask about agents, pricing, process'}
                  className="min-w-0 flex-1 border border-ink/30 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/40 focus:border-ink focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isTyping}
                  aria-label="Send message"
                  className="flex items-center gap-1.5 bg-signal px-4 py-2.5 font-kicker text-[12px] font-medium uppercase tracking-[0.1em] text-ink transition-opacity disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  Send
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
