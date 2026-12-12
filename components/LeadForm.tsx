"use client";

import { useId, useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import { HONEYPOT_FIELD, type LeadSource } from "@/lib/leads/constants";

type Status =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; message: string }
  | { state: "error"; message: string };

type FieldErrors = Partial<Record<"name" | "email" | "service" | "message", string[]>>;

type Props = {
  variant: "inline" | "modal";
  source: LeadSource;
  serviceOptions?: string[];
  defaultService?: string;
};

/**
 * Basic checks (required, email format, length) use the browser's built-in
 * validation, so no validation library is shipped to visitors. The API route
 * re-validates everything with zod and returns per-field errors if needed.
 */
export function LeadForm({ variant, source, serviceOptions, defaultService }: Props) {
  const pathname = usePathname();
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    setStatus({ state: "submitting" });
    setFieldErrors({});

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source, page: pathname }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string; fieldErrors?: FieldErrors };

      if (!res.ok) {
        setFieldErrors(json.fieldErrors ?? {});
        setStatus({ state: "error", message: json.error ?? "Something went wrong. Please try again." });
        return;
      }

      const firstName = (data.name ?? "").trim().split(/\s+/)[0];
      form.reset();
      setStatus({
        state: "success",
        message: `Thanks${firstName ? `, ${firstName}` : ""}! Your inquiry has been received. Our team will reach out within 1 business day.`,
      });
    } catch {
      setStatus({
        state: "error",
        message: "We couldn't send your message. Check your connection, or email us at info@barabaricollective.org.",
      });
    }
  }

  const submitting = status.state === "submitting";
  // Unique per form instance: the same form can exist on several kept-alive pages at once.
  const uid = useId();
  const fieldId = (name: string) => `${uid}-${name}`;
  const errorFor = (name: keyof FieldErrors) =>
    fieldErrors[name]?.[0] ? (
      <span className="field-error" id={`${fieldId(name)}-error`}>
        {fieldErrors[name]![0]}
      </span>
    ) : null;
  const invalidProps = (name: keyof FieldErrors) =>
    fieldErrors[name]?.length
      ? { "aria-invalid": true as const, "aria-describedby": `${fieldId(name)}-error` }
      : {};

  const nameField = (
    <div className="form-group">
      <label htmlFor={fieldId("name")}>Your Name</label>
      <input
        type="text"
        id={fieldId("name")}
        name="name"
        placeholder={variant === "inline" ? "Aarav Mehta" : "Your full name"}
        autoComplete="name"
        // In the popup, start typing straight away (the dialog moves focus here when it opens).
        autoFocus={variant === "modal"}
        required
        minLength={2}
        maxLength={120}
        {...invalidProps("name")}
      />
      {errorFor("name")}
    </div>
  );

  const emailField = (
    <div className="form-group">
      <label htmlFor={fieldId("email")}>Work Email</label>
      <input
        type="email"
        id={fieldId("email")}
        name="email"
        placeholder={variant === "inline" ? "aarav@company.com" : "you@company.com"}
        autoComplete="email"
        required
        maxLength={254}
        {...invalidProps("email")}
      />
      {errorFor("email")}
    </div>
  );

  return (
    <form className={`contact-form${variant === "modal" ? " modal-form" : ""}`} onSubmit={onSubmit}>
      {variant === "inline" ? (
        <div className="form-row">
          {nameField}
          {emailField}
        </div>
      ) : (
        <>
          {nameField}
          {emailField}
        </>
      )}

      {serviceOptions ? (
        <div className="form-group">
          <label htmlFor={fieldId("service")}>Service Needed</label>
          <select id={fieldId("service")} name="service" defaultValue={defaultService ?? ""} {...invalidProps("service")}>
            <option value="">Not sure yet / multiple services</option>
            {serviceOptions.map((title) => (
              <option key={title} value={title}>
                {title}
              </option>
            ))}
          </select>
          {errorFor("service")}
        </div>
      ) : defaultService ? (
        <input type="hidden" name="service" value={defaultService} />
      ) : null}

      <div className="form-group">
        <label htmlFor={fieldId("message")}>{variant === "inline" ? "Project Brief" : "What are we building?"}</label>
        <textarea
          id={fieldId("message")}
          name="message"
          rows={3}
          placeholder={
            variant === "inline"
              ? "Share your goals, timeline, or technical challenges..."
              : "Briefly describe your product, goals, or timeline..."
          }
          required
          minLength={10}
          maxLength={5000}
          {...invalidProps("message")}
        />
        {errorFor("message")}
      </div>

      {/* Honeypot: hidden from people and screen readers, filled in by spam bots. */}
      <div className="honeypot" aria-hidden="true">
        <label htmlFor={fieldId(HONEYPOT_FIELD)}>Leave this field empty</label>
        <input type="text" id={fieldId(HONEYPOT_FIELD)} name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        className={`btn ${variant === "inline" ? "btn-yellow" : "btn-primary"} btn-full`}
        disabled={submitting}
        aria-busy={submitting}
      >
        {submitting ? "Sending…" : variant === "inline" ? "Send project inquiry" : "Request Discovery Call"}{" "}
        {!submitting && <span aria-hidden="true">↗</span>}
      </button>

      <p className={`form-status${status.state === "error" ? " is-error" : ""}`} role="status" aria-live="polite">
        {status.state === "success" || status.state === "error" ? status.message : ""}
      </p>
    </form>
  );
}
