"use client";

import { useId, useRef, useState } from "react";
import styles from "./docs.module.css";

type Status = "idle" | "sending" | "sent" | "error";

// The docs "Get help" card and the pop-up it opens. Each request is emailed to
// support@gatherwise.io through Web3Forms (https://web3forms.com, form
// "Gatherwise docs help"): the browser posts it to their API with the form's
// access key and they email it on, with Reply-To set to the person who wrote,
// so replying from the support inbox goes straight back to them. The key lives
// in NEXT_PUBLIC_WEB3FORMS_KEY (.env.local and Vercel); it is public by design,
// since it can only send to the address set on that form.
const ENDPOINT = "https://api.web3forms.com/submit";
const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
const SUPPORT = "support@gatherwise.io";

// Phosphor icons (light weight): ChatCircleDots, X, PaperPlaneTilt
const CHAT =
  "M138,128a10,10,0,1,1-10-10A10,10,0,0,1,138,128ZM84,118a10,10,0,1,0,10,10A10,10,0,0,0,84,118Zm88,0a10,10,0,1,0,10,10A10,10,0,0,0,172,118Zm58,10A102,102,0,0,1,79.31,217.65L44.44,229.27a14,14,0,0,1-17.71-17.71l11.62-34.87A102,102,0,1,1,230,128Zm-12,0A90,90,0,1,0,50.08,173.06a6,6,0,0,1,.5,4.91L38.12,215.35a2,2,0,0,0,2.53,2.53L78,205.42a6.2,6.2,0,0,1,1.9-.31,6.09,6.09,0,0,1,3,.81A90,90,0,0,0,218,128Z";
const X =
  "M204.24,195.76a6,6,0,1,1-8.48,8.48L128,136.49,60.24,204.24a6,6,0,0,1-8.48-8.48L119.51,128,51.76,60.24a6,6,0,0,1,8.48-8.48L128,119.51l67.76-67.75a6,6,0,0,1,8.48,8.48L136.49,128Z";

export default function HelpDialog() {
  const id = useId();
  const ref = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  const open = () => {
    if (status !== "sending") setStatus("idle");
    ref.current?.showModal();
  };
  const close = () => ref.current?.close();

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (f.botcheck) return; // the hidden spam trap was filled in: a bot
    setStatus("sending");
    const topic = document.title.replace(/\s*\|\s*Gatherwise Docs$/, "");
    try {
      if (!KEY) throw new Error("NEXT_PUBLIC_WEB3FORMS_KEY is not set");
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: KEY,
          subject: `Help request: ${topic}`,
          from_name: "Gatherwise docs",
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
    <>
      <button type="button" className={styles.helpCard} onClick={open} aria-haspopup="dialog">
        <span className={styles.helpIcon} aria-hidden="true">
          <svg viewBox="0 0 256 256" width="18" height="18" fill="currentColor">
            <path d={CHAT} />
          </svg>
        </span>
        <span>
          <strong>Get help</strong>
          <span>Can&apos;t find an answer? Ask us.</span>
        </span>
      </button>

      <dialog
        ref={ref}
        className={styles.help}
        aria-labelledby={`${id}-title`}
        onClick={(e) => {
          if (e.target === e.currentTarget) close(); // click on the backdrop
        }}
      >
        <div className={styles.helpPanel}>
          <button type="button" className={styles.helpClose} onClick={close} aria-label="Close">
            <svg viewBox="0 0 256 256" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d={X} />
            </svg>
          </button>

          <h2 id={`${id}-title`} className={styles.helpTitle}>
            {status === "sent" ? "Thank you for your message" : "Get help"}
          </h2>

          {status === "sent" ? (
            <div role="status">
              <p className={styles.helpText}>
                We&apos;ll reply by email, usually within one business day.
              </p>
              <button type="button" className={styles.helpDone} onClick={close}>
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit}>
              <p className={styles.helpText}>
                Tell us what you&apos;re trying to do and we&apos;ll get back to you by email.
              </p>
              <label className={styles.helpLabel} htmlFor={`${id}-email`}>
                Your email
              </label>
              <input
                id={`${id}-email`}
                className={styles.helpInput}
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder="you@yourstudio.com"
              />
              <label className={styles.helpLabel} htmlFor={`${id}-msg`}>
                How can we help?
              </label>
              <textarea
                id={`${id}-msg`}
                className={styles.helpInput}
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
                className={styles.helpTrap}
                aria-hidden="true"
              />
              {status === "error" && (
                <p className={styles.helpError} role="alert">
                  That didn&apos;t send. Please try again, or email us at{" "}
                  <a href={`mailto:${SUPPORT}`}>{SUPPORT}</a>.
                </p>
              )}
              <button type="submit" className={styles.helpSend} disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
