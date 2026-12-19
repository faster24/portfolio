"use client";

import { Bot } from "lucide-react";
import { useId, useMemo, useState } from "react";

const assistantIntro =
    "Hi, I can share details about my work, projects, and experience. What would you like to know?";

type Message = {
    id: string;
    role: "assistant" | "user";
    text: string;
};

export function ChatbotAssistant() {
    const [isOpen, setIsOpen] = useState(false);
    const [inputValue, setInputValue] = useState("");
    const [messages, setMessages] = useState<Message[]>([
        { id: "intro", role: "assistant", text: assistantIntro },
    ]);
    const inputId = useId();

    const messageList = useMemo(() => messages, [messages]);

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const trimmedValue = inputValue.trim();
        if (!trimmedValue) {
            return;
        }

        const userMessage: Message = {
            id: `user-${Date.now()}`,
            role: "user",
            text: trimmedValue,
        };

        const assistantMessage: Message = {
            id: `assistant-${Date.now()}`,
            role: "assistant",
            text: "Thanks for the question. I will answer once the CV assistant is connected.",
        };

        setMessages((current) => [...current, userMessage, assistantMessage]);
        setInputValue("");
    };

    return (
        <div className="fixed bottom-2 right-6 z-50 flex flex-col items-end gap-3">
            <button
                type="button"
                onClick={() => setIsOpen((current) => !current)}
                className="flex items-center gap-3 rounded-full border border-[color:var(--border-strong)] bg-[color:var(--foreground)] px-4 py-3 text-sm font-semibold text-[color:var(--background)] shadow-lg shadow-black/15 transition-transform hover:-translate-y-0.5"
                aria-expanded={isOpen}
                aria-controls="assistant-panel"
            >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--background)] text-[color:var(--foreground)]">
                    <Bot className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            </button>

            <div
                id="assistant-panel"
                className={`w-[min(90vw,380px)] overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface-elevated)] shadow-2xl transition-all duration-300 ${
                    isOpen
                        ? "pointer-events-auto translate-y-0 opacity-100"
                        : "pointer-events-none translate-y-4 opacity-0"
                }`}
                role="dialog"
                aria-label="Personal assistant chat"
            >
                <div className="flex items-center justify-between border-b border-[color:var(--border)] px-5 py-4">
                    <div>
                        <p className="text-sm font-semibold text-[color:var(--foreground)]">Nyii Assistant</p>
                        <p className="text-xs text-[color:var(--muted-foreground)]">
                            Personal profile chat
                        </p>
                    </div>
                    <span className="rounded-full bg-[color:var(--muted)] px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-[color:var(--muted-foreground)]">
                        Preview
                    </span>
                </div>

                <div className="max-h-[320px] space-y-4 overflow-y-auto px-5 py-4">
                    {messageList.map((message) => (
                        <div
                            key={message.id}
                            className={`flex ${
                                message.role === "user" ? "justify-end" : "justify-start"
                            }`}
                        >
                            <div
                                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                                    message.role === "user"
                                        ? "bg-[color:var(--accent)] text-[color:var(--accent-foreground)]"
                                        : "bg-[color:var(--muted)] text-[color:var(--foreground)]"
                                }`}
                            >
                                {message.text}
                            </div>
                        </div>
                    ))}
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="border-t border-[color:var(--border)] px-5 py-4"
                >
                    <label htmlFor={inputId} className="sr-only">
                        Ask the assistant
                    </label>
                    <div className="flex items-center gap-3">
                        <input
                            id={inputId}
                            type="text"
                            value={inputValue}
                            onChange={(event) => setInputValue(event.target.value)}
                            placeholder="Ask about projects, skills, experience..."
                            className="h-11 flex-1 rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] px-4 text-sm text-[color:var(--foreground)] outline-none transition focus:border-[color:var(--border-strong)]"
                        />
                        <button
                            type="submit"
                            className="inline-flex h-11 items-center justify-center rounded-full bg-[color:var(--foreground)] px-4 text-xs font-semibold uppercase tracking-wide text-[color:var(--background)] transition-opacity hover:opacity-90"
                        >
                            Send
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
