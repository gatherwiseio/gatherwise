"use client";

import { useEffect, useId, useRef, useState } from "react";
import styles from "./support.module.css";

type Status = "idle" | "sending" | "sent" | "error";

// The footer "Support" and "Contact" links open this pop-up instead of the mail
// app (data-support-link="support" | "contact"). It is the docs "Get help" form
// (app/docs/HelpDialog.tsx) in the homepage's colours, and it sends the same
// way: posted to Web3Forms, which emails it on with Reply-To set to the person
// who wrote. A Web3Forms key always sends to the one address set on its form,
// so "contact" uses NEXT_PUBLIC_WEB3FORMS_CONTACT_KEY (a form set to
// hello@gatherwise.io) when it exists, and otherwise falls back to the support
// key (support@gatherwise.io). Each link keeps its mailto: href, so it still
// works if this script hasn't loaded.
const ENDPOINT = "https://api.web3forms.com/submit";
const SUPPORT_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
const CONTACT_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_CONTACT_KEY || SUPPORT_KEY;

type Kind = "support" | "contact";
const COPY: Record<Kind, { title: string; text: string; label: string; subject: string; email: string }> = {
  support: {
    title: "Contact support",
    text: "Tell us what you need help with and we\u2019ll get back to you by email.",
    label: "How can we help?",
    subject: "Support request from gatherwise.io",
    email: "support@gatherwise.io",
  },
  contact: {
    title: "Send us a message",
    text: "Questions about Gatherwise, pricing or partnerships? Write to us and we\u2019ll get back to you by email.",
    label: "Your message",
    subject: "Message from gatherwise.io",
    email: "hello@gatherwise.io",
  },
};

// Phosphor X (light)
const X =
  "M204.24,195.76a6,6,0,1,1-8.48,8.48L128,136.49,60.24,204.24a6,6,0,0,1-8.48-8.48L119.51,128,51.76,60.24a6,6,0,0,1,8.48-8.48L128,119.51l67.76-67.75a6,6,0,0,1,8.48,8.48L136.49,128Z";

export default function SupportDialog({ fontClass = "" }: { fontClass?: string }) {
  const id = useId();
  const ref = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [kind, setKind] = useState<Kind>("support");
  const c = COPY[kind];
  const statusRef = useRef(status);
  statusRef.current = status;

  const close = () => ref.current?.close();

  // any link marked data-support-link opens the pop-up
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      const a = (e.target as Element | null)?.closest?.("a[data-support-link]");
      if (!a || !ref.current) return;
      e.preventDefault();
      if (statusRef.current === "sending") return;
      setKind(a.getAttribute("data-support-link") === "contact" ? "contact" : "support");
      setStatus("idle");
      ref.current.showModal();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (f.botcheck) return; // the hidden spam trap was filled in: a bot
    setStatus("sending");
    const key = kind === "contact" ? CONTACT_KEY : SUPPORT_KEY;
    try {
      if (!key) throw new Error("NEXT_PUBLIC_WEB3FORMS_KEY is not set");
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: key,
          subject: c.subject,
          from_name: "Gatherwise website",
          replyto: f.email,
          Email: f.email,
          Message: f.message,
          Page: window.location.href,
        }),
      });
      const json = await res.json().catch(() => null);
      if (res.ok && json?.success) {
        setStatus("sent");
        form.reset();
      } else setStatus("error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <dialog
      ref={ref}
      className={`${fontClass} ${styles.help}`}
      // data-theme re-resolves the font tokens against the next/font classes above
      data-theme="gatherwise"
      aria-labelledby={`${id}-title`}
      onClick={(e) => {
        if (e.target === e.currentTarget) close(); // click on the backdrop
      }}
    >
      <div className={styles.panel}>
        <button type="button" className={styles.close} onClick={close} aria-label="Close">
          <svg viewBox="0 0 256 256" width="18" height="18" fill="currentColor" aria-hidden="true">
            <path d={X} />
          </svg>
        </button>

        <h2 id={`${id}-title`} className={styles.title}>
          {status === "sent" ? "Thank you for your message" : c.title}
        </h2>

        {status === "sent" ? (
          <div role="status">
            <p className={styles.text}>We&apos;ll reply by email, usually within 1&ndash;2 business days.</p>
            <button type="button" className={styles.done} onClick={close}>
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit}>
            <p className={styles.text}>{c.text}</p>
            <label className={styles.label} htmlFor={`${id}-email`}>
              Your email
            </label>
            <input
              id={`${id}-email`}
              className={styles.input}
              type="email"
              name="email"
              required
              autoComplete="email"
            />
            <label className={styles.label} htmlFor={`${id}-msg`}>
              {c.label}
            </label>
            <textarea
              id={`${id}-msg`}
              className={styles.input}
              name="message"
              required
              rows={5}
              maxLength={4000}
            />
            <input
              type="checkbox"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              className={styles.trap}
              aria-hidden="true"
            />
            {status === "error" && (
              <p className={styles.error} role="alert">
                That didn&apos;t send. Please try again, or email us at{" "}
                <a href={`mailto:${c.email}`}>{c.email}</a>.
              </p>
            )}
            <button type="submit" className={styles.send} disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}
