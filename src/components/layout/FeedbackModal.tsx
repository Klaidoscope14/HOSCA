"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, MessageSquareWarning, X } from "lucide-react";

type FeedbackType = "Bug" | "Suggestion" | "Content issue" | "Other";

export type FeedbackPayload = {
  type: FeedbackType;
  message: string;
  email?: string;
  page: string;
  userAgent: string;
  submittedAt: string;
};

/**
 * TODO(backend): connect this to wherever responses should be collected
 * (e.g. Google Forms / Sheets, a Next.js API route, Formspree, Supabase...).
 * Right now it only logs the payload so the UI can be tested end to end.
 */
async function submitFeedback(payload: FeedbackPayload): Promise<void> {
  console.info("[feedback] not yet connected to a backend:", payload);
  await new Promise((r) => setTimeout(r, 500));
}

const TYPES: FeedbackType[] = ["Bug", "Suggestion", "Content issue", "Other"];

export default function FeedbackModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [mounted, setMounted] = useState(false);
  const [type, setType] = useState<FeedbackType>("Bug");
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  const reset = () => {
    setType("Bug");
    setMessage("");
    setEmail("");
    setStatus("idle");
  };

  const close = () => {
    onClose();
    setTimeout(reset, 250);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setStatus("sending");
    await submitFeedback({
      type,
      message: message.trim(),
      email: email.trim() || undefined,
      page: window.location.pathname,
      userAgent: navigator.userAgent,
      submittedAt: new Date().toISOString(),
    });
    setStatus("sent");
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-labelledby="feedback-title"
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-3xl border border-white/10 bg-[#0b0f17] p-6 text-zinc-100 shadow-2xl sm:max-w-lg sm:rounded-3xl"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close feedback form"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>

            {status === "sent" ? (
              <div className="flex flex-col items-center py-8 text-center">
                <CheckCircle2 className="mb-4 h-14 w-14 text-emerald-400" />
                <h2 className="text-2xl font-semibold text-white">Thanks for the feedback!</h2>
                <p className="mt-2 text-zinc-300">It helps us make the HOSCA website better.</p>
                <button
                  type="button"
                  onClick={close}
                  className="mt-6 rounded-full bg-white px-6 py-2.5 font-semibold text-black hover:bg-zinc-200"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <div className="flex items-center gap-3 pr-10">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500/15 text-orange-400">
                    <MessageSquareWarning className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 id="feedback-title" className="text-xl font-semibold text-white">
                      Report a bug / Feedback
                    </h2>
                    <p className="text-sm text-zinc-400">Spotted something broken? Tell us.</p>
                  </div>
                </div>

                <fieldset>
                  <legend className="mb-2 text-sm font-medium text-zinc-300">Type</legend>
                  <div className="flex flex-wrap gap-2">
                    {TYPES.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setType(t)}
                        aria-pressed={type === t}
                        className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                          type === t
                            ? "border-orange-500 bg-orange-500 text-black"
                            : "border-white/15 bg-white/5 text-zinc-200 hover:bg-white/10"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-zinc-300">
                    What happened? <span className="text-orange-400">*</span>
                  </span>
                  <textarea
                    required
                    rows={5}
                    maxLength={2000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe the issue or idea. Which page, what device, what you expected..."
                    className="w-full resize-y rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-base text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-zinc-300">Email (optional)</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="So we can follow up"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-base text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none"
                  />
                </label>

                <button
                  type="submit"
                  disabled={status === "sending" || !message.trim()}
                  className="w-full rounded-full bg-orange-500 px-6 py-3 font-semibold text-black transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {status === "sending" ? "Sending..." : "Send feedback"}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
