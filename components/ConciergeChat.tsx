"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { getConciergeReply, CONCIERGE_SUGGESTIONS } from "@/lib/concierge";

interface Msg {
  from: "bot" | "user";
  text: string;
  links?: { label: string; href: string }[];
}

const GREETING: Msg = {
  from: "bot",
  text: "Hi, I'm the Sunshine concierge — here 24/7, across every timezone. Ask me about yields, rents or the right space for you.",
};

/**
 * Floating AI concierge. Answers instantly from live property data via a
 * deterministic brain (no API key needed). Swap getConciergeReply for an LLM
 * call to go fully conversational.
 */
export default function ConciergeChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const send = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setMessages((m) => [...m, { from: "user", text: clean }]);
    setInput("");
    setTyping(true);
    // Small delay to feel conversational
    setTimeout(() => {
      const reply = getConciergeReply(clean);
      setMessages((m) => [
        ...m,
        { from: "bot", text: reply.text, links: reply.links },
      ]);
      setTyping(false);
    }, 550);
  };

  return (
    <>
      {/* Launcher */}
      <motion.button
        onClick={() => setOpen((o) => !o)}
        data-cursor="link"
        aria-label="Open concierge chat"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 300, damping: 20 }}
        className="fixed bottom-6 right-6 z-[80] flex h-14 w-14 items-center justify-center rounded-full bg-gold-sheen text-charcoal-950 shadow-2xl shadow-gold-500/30"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} className="text-2xl">
              ✕
            </motion.span>
          ) : (
            <motion.span key="c" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} className="text-xl">
              💬
            </motion.span>
          )}
        </AnimatePresence>
        {!open && (
          <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-70" />
            <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-green-400 ring-2 ring-charcoal-950" />
          </span>
        )}
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="fixed bottom-24 right-6 z-[80] flex h-[520px] w-[calc(100vw-3rem)] max-w-[380px] flex-col overflow-hidden rounded-3xl glass-strong shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-gold-400/10 p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-sheen font-serif text-lg font-bold text-charcoal-950">
                S
              </span>
              <div className="leading-tight">
                <div className="font-serif text-ivory">Sunshine Concierge</div>
                <div className="flex items-center gap-1.5 text-[11px] text-ivory/50">
                  <span className="h-2 w-2 rounded-full bg-green-400" /> Online · replies instantly
                </div>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="no-scrollbar flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm ${
                      m.from === "user"
                        ? "bg-gold-sheen text-charcoal-950"
                        : "bg-charcoal-800 text-ivory/90"
                    }`}
                  >
                    <p>{m.text}</p>
                    {m.links && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {m.links.map((l) =>
                          l.href.startsWith("http") ? (
                            <a
                              key={l.label}
                              href={l.href}
                              target="_blank"
                              rel="noreferrer"
                              className="rounded-full bg-charcoal-950/40 px-2.5 py-1 text-[11px] font-medium text-gold-200 hover:bg-charcoal-950/60"
                            >
                              {l.label} →
                            </a>
                          ) : (
                            <Link
                              key={l.label}
                              href={l.href}
                              onClick={() => setOpen(false)}
                              className="rounded-full bg-charcoal-950/40 px-2.5 py-1 text-[11px] font-medium text-gold-200 hover:bg-charcoal-950/60"
                            >
                              {l.label} →
                            </Link>
                          )
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="flex gap-1 rounded-2xl bg-charcoal-800 px-4 py-3">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="h-1.5 w-1.5 rounded-full bg-ivory/50"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Suggestions */}
            {messages.length <= 1 && (
              <div className="flex flex-wrap gap-1.5 px-4 pb-2">
                {CONCIERGE_SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="rounded-full border border-gold-400/20 px-3 py-1.5 text-[11px] text-ivory/70 hover:bg-gold-400/10"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-gold-400/10 p-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about yields, rents, hubs…"
                className="flex-1 rounded-full bg-charcoal-900/70 px-4 py-2.5 text-sm text-ivory placeholder:text-ivory/35 outline-none focus:ring-1 focus:ring-gold-400/50"
              />
              <button
                type="submit"
                aria-label="Send"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-sheen text-charcoal-950"
              >
                ↑
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
