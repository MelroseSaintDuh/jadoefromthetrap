"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT_TOPICS } from "@data/site";
import { ArrowRightIcon, CheckIcon, MailIcon } from "@/components/ui/Icons";

type FieldName = "name" | "email" | "company" | "topic" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;

interface FormState {
  status: "idle" | "success" | "error" | "not_configured";
  message?: string;
  fieldErrors?: FieldErrors;
}

export function ContactForm({ defaultTopic = "", mailto }: { defaultTopic?: string; mailto: string | null }) {
  const [state, setState] = useState<FormState>({ status: "idle" });
  const [pending, setPending] = useState(false);
  const startedAtRef = useRef(0);
  const successRef = useRef<HTMLDivElement | null>(null);
  const validDefault = CONTACT_TOPICS.some((t) => t.value === defaultTopic) ? defaultTopic : "";

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (state.status !== "success") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    successRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  }, [state.status]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      company: String(fd.get("company") || ""),
      topic: String(fd.get("topic") || ""),
      message: String(fd.get("message") || ""),
      website: String(fd.get("website") || ""),
      form_started_at: String(startedAtRef.current || ""),
    };
    setPending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        message?: string;
        fieldErrors?: FieldErrors;
      };
      if (res.ok && data.ok) {
        if (payload.website) {
          // Honeypot: behave like success, nothing was sent.
          setState({ status: "success" });
          return;
        }
        setState({ status: "success" });
      } else if (data.error === "not_configured") {
        setState({
          status: "not_configured",
          message: "The inbox is not configured at the moment. Use the direct email link instead.",
        });
      } else {
        setState({
          status: "error",
          message: data.message || "The message could not be sent. Please try again shortly.",
          fieldErrors: data.fieldErrors,
        });
        startedAtRef.current = Date.now();
      }
    } catch {
      setState({ status: "error", message: "The contact service is temporarily unavailable. Please try again shortly." });
      startedAtRef.current = Date.now();
    } finally {
      setPending(false);
    }
  }

  if (state.status === "success") {
    return (
      <div className="contact-success" ref={successRef} role="status" aria-live="polite">
        <span className="mono contact-success__kicker"><CheckIcon width={16} height={16} /> Message sent</span>
        <h2>Your message is on its way.</h2>
        <p>
          Thank you for reaching out. Your inquiry was delivered to the inbox that handles booking, business, press and collaboration
          messages. Replies go to the email address you entered.
        </p>
        <button type="button" className="btn btn--ink" onClick={() => window.location.reload()}>Send another message</button>
      </div>
    );
  }

  const errors = state.status === "error" ? state.fieldErrors || {} : {};

  return (
    <form onSubmit={onSubmit} className="contact-form" noValidate>
      {state.status === "error" && state.message && (
        <div className="form-alert" role="alert">{state.message}</div>
      )}
      {state.status === "not_configured" && (
        <div className="form-alert" role="alert">
          {state.message}{" "}
          {mailto && (
            <a href={`mailto:${mailto}`} className="contact-fallback__mail">Email {mailto}</a>
          )}
        </div>
      )}

      <div className="form-grid">
        <label className="field">
          <span className="field__label">Name <em>*</em></span>
          <input name="name" type="text" autoComplete="name" required maxLength={120} aria-invalid={!!errors.name} aria-describedby={errors.name ? "err-name" : undefined} />
          {errors.name && <span className="field__error" id="err-name">{errors.name}</span>}
        </label>
        <label className="field">
          <span className="field__label">Email <em>*</em></span>
          <input name="email" type="email" autoComplete="email" required maxLength={254} aria-invalid={!!errors.email} aria-describedby={errors.email ? "err-email" : undefined} />
          {errors.email && <span className="field__error" id="err-email">{errors.email}</span>}
        </label>
        <label className="field">
          <span className="field__label">Company / organisation</span>
          <input name="company" type="text" autoComplete="organization" maxLength={160} aria-invalid={!!errors.company} />
        </label>
        <label className="field">
          <span className="field__label">Topic <em>*</em></span>
          <select name="topic" required defaultValue={validDefault} aria-invalid={!!errors.topic} aria-describedby={errors.topic ? "err-topic" : undefined}>
            <option value="" disabled>Choose one</option>
            {CONTACT_TOPICS.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
          {errors.topic && <span className="field__error" id="err-topic">{errors.topic}</span>}
        </label>
        <label className="field field--full">
          <span className="field__label">Message <em>*</em></span>
          <textarea
            name="message"
            rows={6}
            required
            minLength={20}
            maxLength={4000}
            placeholder="The date, city, venue or project, the format, timing and anything else useful."
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "err-message" : "hint-message"}
          />
          <span className="field__hint" id="hint-message">At least 20 characters. Do not include passwords or sensitive personal data.</span>
          {errors.message && <span className="field__error" id="err-message">{errors.message}</span>}
        </label>
      </div>

      {/* Honeypot: hidden from people, tempting to bots. */}
      <div className="hp" aria-hidden="true">
        <label>Website (leave blank)<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="contact-form__foot">
        <p className="mono contact-form__note">Sending this form is an inquiry only. It does not confirm a booking or a collaboration.</p>
        <button type="submit" className="btn btn--crimson btn--big" disabled={pending}>
          {pending ? (<><span className="btn-spinner" aria-hidden="true" />Sending…</>) : "Send message"} <ArrowRightIcon width={18} height={18} />
        </button>
      </div>
    </form>
  );
}

export function ContactFallback({ mailto }: { mailto: string | null }) {
  return (
    <div className="contact-fallback">
      <span className="mono contact-fallback__status"><i className="dot" aria-hidden="true" /> Direct contact</span>
      <h3>Email the inbox directly.</h3>
      <p>
        The message form is switched off until the mail service is configured for this site. You can still send an inquiry to the
        inbox below, or reach the official accounts on the Socials page.
      </p>
      {mailto ? (
        <>
          <a className="contact-fallback__mail" href={`mailto:${mailto}?subject=${encodeURIComponent("Website inquiry — JadoeFromTheTrap")}`}>
            <MailIcon width={18} height={18} style={{ display: "inline", verticalAlign: "-3px", marginRight: 8 }} />
            {mailto}
          </a>
          <p className="mono">Opens your email app with a pre-filled subject line.</p>
        </>
      ) : (
        <p>The site form inbox has not been set up here yet. For features and bookings, use the contact listed on this page; other inquiries can go to the official accounts on the Socials page.</p>
      )}
    </div>
  );
}
