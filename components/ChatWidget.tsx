"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { ChatBubbleIcon, CloseIcon, SendIcon } from "@/components/icons/Icons";

type ChatMessage = { role: "user" | "assistant"; content: string };

export default function ChatWidget() {
  const { lang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!listRef.current) return;
    listRef.current.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isStreaming]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  async function sendMessage(e: FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || isStreaming) return;

    setError(false);
    const history = [...messages, { role: "user" as const, content: text }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setIsStreaming(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history, lang }),
      });

      if (!res.ok || !res.body) throw new Error(`chat request failed: ${res.status}`);

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";

      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages((prev) => {
          const next = [...prev];
          next[next.length - 1] = { role: "assistant", content: acc };
          return next;
        });
      }

      if (!acc.trim()) throw new Error("empty assistant response");
    } catch {
      setError(true);
      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setIsStreaming(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? t.chat.closeLabel : t.chat.launcherLabel}
        aria-expanded={open}
        className="fixed bottom-6 right-6 z-40 flex size-14 items-center justify-center rounded-full border border-white bg-white text-black shadow-[0_8px_30px_rgba(0,0,0,0.4)] transition-transform duration-300 hover:scale-105 active:scale-95 sm:bottom-8 sm:right-8"
      >
        {open ? <CloseIcon className="size-6" /> : <ChatBubbleIcon className="size-6" />}
      </button>

      <div
        role="dialog"
        aria-modal="true"
        aria-label={t.chat.title}
        className={`fixed bottom-24 right-4 left-4 z-40 flex h-[min(70svh,560px)] flex-col overflow-hidden rounded-2xl border border-line bg-black/95 shadow-2xl backdrop-blur-xl transition-all duration-300 sm:bottom-28 sm:left-auto sm:right-8 sm:w-96 ${
          open
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-4 scale-95 opacity-0"
        }`}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div>
            <p className="font-display text-base text-white">{t.chat.title}</p>
            <p className="text-sm text-grey">{t.chat.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t.chat.closeLabel}
            className="flex size-8 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-white hover:text-white"
          >
            <CloseIcon className="size-4" />
          </button>
        </div>

        <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
          <ChatBubble role="assistant" content={t.chat.welcome} />
          {messages.map((m, i) => (
            <ChatBubble
              key={i}
              role={m.role}
              content={m.content}
              pending={isStreaming && i === messages.length - 1 && m.role === "assistant" && m.content === ""}
            />
          ))}
          {error && (
            <ChatBubble role="assistant" content={t.chat.errorMessage} isError />
          )}
        </div>

        <form onSubmit={sendMessage} className="flex items-center gap-2 border-t border-line px-4 py-3">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.chat.placeholder}
            disabled={isStreaming}
            className="min-w-0 flex-1 rounded-lg border border-line bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder:text-grey outline-none transition-colors focus:border-white disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={isStreaming || !input.trim()}
            aria-label={t.chat.send}
            className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-white text-white transition-colors hover:bg-white hover:text-black disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-white"
          >
            <SendIcon className="size-4" />
          </button>
        </form>
        <p className="px-5 pb-3 text-center text-xs text-grey/70">{t.chat.disclaimer}</p>
      </div>
    </>
  );
}

function ChatBubble({
  role,
  content,
  pending = false,
  isError = false,
}: {
  role: "user" | "assistant";
  content: string;
  pending?: boolean;
  isError?: boolean;
}) {
  const isUser = role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm leading-6 ${
          isUser
            ? "bg-white text-black"
            : isError
              ? "border border-white/20 bg-white/5 text-grey"
              : "border border-line bg-white/[0.04] text-white"
        }`}
      >
        {content || (pending ? <TypingDots /> : null)}
      </div>
    </div>
  );
}

function TypingDots() {
  return (
    <span className="flex items-center gap-1 py-1">
      <span className="size-1.5 animate-bounce rounded-full bg-grey [animation-delay:-0.3s]" />
      <span className="size-1.5 animate-bounce rounded-full bg-grey [animation-delay:-0.15s]" />
      <span className="size-1.5 animate-bounce rounded-full bg-grey" />
    </span>
  );
}
