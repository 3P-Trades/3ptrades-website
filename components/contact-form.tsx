"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";

type Props = {
  subject: string;
  applying: boolean;
  challenge: [number, number];
  preview: boolean;
};

export function ContactForm({ subject, applying, challenge, preview }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const [challengeError, setChallengeError] = useState(false);
  const [numbers, setNumbers] = useState(challenge);
  const start = useRef(0);
  const result = useRef<HTMLHeadingElement>(null);
  const answer = useRef<HTMLInputElement>(null);
  const name = useRef<HTMLInputElement>(null);

  useEffect(() => { start.current = Date.now(); }, []);
  useEffect(() => {
    if (status === "sent") result.current?.focus();
  }, [status]);

  function reset() {
    start.current = Date.now();
    setNumbers([1 + Math.floor(Math.random() * 10), 1 + Math.floor(Math.random() * 10)]);
    setStatus("idle");
    requestAnimationFrame(() => name.current?.focus());
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = new FormData(event.currentTarget);
    const sum = numbers[0] + numbers[1];
    const value = Number(form.get("challenge"));
    setError("");
    if (value !== sum) {
      setChallengeError(true);
      answer.current?.select();
      return;
    }
    setChallengeError(false);
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          subject: form.get("subject"),
          message: form.get("message"),
          website: form.get("website"),
          _formLoadTime: start.current,
          _submitTime: Date.now(),
          _challengeAnswer: sum,
          _challengeInput: value,
        }),
      });
      if (!response.ok) {
        const data = await response.json();
        setError(data.error || "Couldn’t send your message. Please try again.");
        setStatus("idle");
        return;
      }
      setStatus("sent");
    } catch {
      setError("We couldn’t reach the server. Please retry or email info@3ptrades.com.");
      setStatus("idle");
    }
  }

  if (status === "sent") {
    return (
      <div className="contact-sheet confirmation">
        <Check aria-hidden size={42} />
        <h2 ref={result} tabIndex={-1}>{preview ? "Test complete" : "Message received"}</h2>
        <p>{preview ? "Your local submission passed validation. Email delivery is off." : "Thank you for getting in touch. We’ll reply within 24 hours."}</p>
        <button type="button" className="text-link" onClick={reset}>Send another message <ArrowUpRight aria-hidden /></button>
      </div>
    );
  }

  return (
    <form className="contact-sheet" onSubmit={submit}>
      <div hidden>
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <fieldset disabled={status === "sending"}>
        <legend className="sr-only">{applying ? "Application" : "Send a message"}</legend>
        <div className="field-pair">
          <label>Your name<input name="name" autoComplete="name" placeholder="Full name" ref={name} required /></label>
          <label>Email address<input type="email" inputMode="email" autoComplete="email" name="email" placeholder="you@company.com" required /></label>
        </div>
        <label>Subject<input name="subject" placeholder="What would you like to discuss?" defaultValue={subject} required /></label>
        <label>Message<textarea name="message" placeholder={applying ? "Your introduction and résumé link" : "Tell us about your project"} rows={4} required /></label>
        <div>
          <label className="challenge">
            What is {numbers[0]} + {numbers[1]}?
            <input ref={answer} name="challenge" inputMode="numeric" placeholder="Answer" required
              aria-invalid={challengeError} aria-describedby={challengeError ? "math-error" : undefined}
              onChange={() => setChallengeError(false)} />
          </label>
          {challengeError && <p className="form-error" id="math-error" role="alert">Please check the sum and try again.</p>}
        </div>
        {error && <p role="alert" className="form-error">{error}</p>}
        <button type="submit" className="button primary" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : applying ? "Submit application" : "Send message"}
          <ArrowUpRight aria-hidden size={18} />
        </button>
        {preview && <small>Local preview · Email delivery is off</small>}
      </fieldset>
    </form>
  );
}
