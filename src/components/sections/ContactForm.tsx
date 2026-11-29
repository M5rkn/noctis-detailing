"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";
import { serviceOptions } from "@/lib/data";
import { validateContact, type ContactErrors, type ContactPayload } from "@/lib/validation";
import { Button } from "../ui/Button";
import { SELECT_SERVICE_EVENT } from "@/lib/events";

type Status =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success" }
  | { state: "error"; message: string; unavailable?: boolean };

const empty: ContactPayload = { name: "", phone: "", email: "", service: "", message: "" };

export function ContactForm() {
  const [values, setValues] = useState<ContactPayload>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactPayload, boolean>>>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [honeypot, setHoneypot] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const uid = useId();

  useEffect(() => {
    const onSelect = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (serviceOptions.some((o) => o.value === id)) {
        setValues((v) => ({ ...v, service: id }));
        setErrors((err) => ({ ...err, service: undefined }));
      }
    };
    window.addEventListener(SELECT_SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, onSelect);
  }, []);

  const update = (field: keyof ContactPayload, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field]) setErrors((err) => ({ ...err, [field]: validateContact(next).errors[field] }));
    if (status.state === "error" || status.state === "success") setStatus({ state: "idle" });
  };

  const blur = (field: keyof ContactPayload) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((err) => ({ ...err, [field]: validateContact(values).errors[field] }));
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status.state === "submitting") return;

    const { data, errors: found } = validateContact(values);
    setErrors(found);
    setTouched({ name: true, phone: true, email: true, service: true, message: true });

    const firstInvalid = (Object.keys(found) as (keyof ContactPayload)[])[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus({ state: "submitting" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, company: honeypot }),
      });
      const body = (await response.json().catch(() => ({}))) as {
        message?: string;
        errors?: ContactErrors;
      };

      if (response.ok) {
        setStatus({ state: "success" });
        setValues(empty);
        setTouched({});
        setErrors({});
        return;
      }
      if (response.status === 422 && body.errors) {
        setErrors(body.errors);
        setStatus({ state: "error", message: "Please check the highlighted fields." });
        return;
      }
      setStatus({
        state: "error",
        unavailable: response.status === 503,
        message: body.message ?? "Something went wrong on our side. Please try again in a moment.",
      });
    } catch {
      setStatus({
        state: "error",
        message: "We couldn't reach the server. Check your connection and try again.",
      });
    }
  };

  const fieldId = (name: string) => `${uid}-${name}`;
  const errorId = (name: string) => `${uid}-${name}-error`;

  const inputBase =
    "peer w-full border-0 border-b bg-transparent px-0 pt-7 pb-3 text-[0.98rem] text-bone placeholder-transparent transition-colors duration-300 focus:ring-0 focus:outline-none";

  const fieldClass = (name: keyof ContactPayload) =>
    `${inputBase} ${errors[name] ? "border-danger focus:border-danger" : "border-white/15 hover:border-white/30 focus:border-gold"}`;

  const label = (name: keyof ContactPayload, text: string, optional = false) => (
    <label
      htmlFor={fieldId(name)}
      className="pointer-events-none absolute top-7 left-0 origin-left text-[0.98rem] text-mist transition-all duration-300 ease-luxe peer-focus:top-1 peer-focus:text-[0.65rem] peer-focus:tracking-[0.22em] peer-focus:text-gold peer-focus:uppercase peer-[:not(:placeholder-shown)]:top-1 peer-[:not(:placeholder-shown)]:text-[0.65rem] peer-[:not(:placeholder-shown)]:tracking-[0.22em] peer-[:not(:placeholder-shown)]:uppercase"
    >
      {text}
      {optional && <span className="normal-case tracking-normal text-mist/70"> (optional)</span>}
    </label>
  );

  const errorText = (name: keyof ContactPayload) => (
    <AnimatePresence initial={false}>
      {errors[name] && (
        <motion.p
          id={errorId(name)}
          className="mt-2 text-xs text-danger"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
        >
          {errors[name]}
        </motion.p>
      )}
    </AnimatePresence>
  );

  const aria = (name: keyof ContactPayload) => ({
    id: fieldId(name),
    name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? errorId(name) : undefined,
  });

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative" aria-describedby={`${uid}-status`}>
      <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
        <div className="relative">
          <input
            {...aria("name")}
            type="text"
            autoComplete="name"
            placeholder="Full name"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            onBlur={() => blur("name")}
            className={fieldClass("name")}
            required
          />
          {label("name", "Full name")}
          {errorText("name")}
        </div>

        <div className="relative">
          <input
            {...aria("phone")}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="Phone"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            onBlur={() => blur("phone")}
            className={fieldClass("phone")}
            required
          />
          {label("phone", "Phone")}
          {errorText("phone")}
        </div>

        <div className="relative">
          <input
            {...aria("email")}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="Email"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            onBlur={() => blur("email")}
            className={fieldClass("email")}
            required
          />
          {label("email", "Email")}
          {errorText("email")}
        </div>

        <div className="relative">
          <label htmlFor={fieldId("service")} className="absolute top-1 left-0 text-[0.65rem] tracking-[0.22em] text-mist uppercase">
            Service
          </label>
          <select
            {...aria("service")}
            value={values.service}
            onChange={(e) => update("service", e.target.value)}
            onBlur={() => blur("service")}
            className={`${fieldClass("service")} select-arrow cursor-pointer appearance-none pr-8 ${values.service ? "" : "text-mist"}`}
            required
          >
            <option value="" disabled className="bg-graphite text-mist">
              Select a service
            </option>
            {serviceOptions.map((option) => (
              <option key={option.value} value={option.value} className="bg-graphite text-bone">
                {option.label}
              </option>
            ))}
          </select>
          {errorText("service")}
        </div>

        <div className="relative sm:col-span-2">
          <textarea
            {...aria("message")}
            rows={4}
            placeholder="Tell us about the car"
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            onBlur={() => blur("message")}
            className={`${fieldClass("message")} resize-none`}
            maxLength={1500}
          />
          {label("message", "Tell us about the car", true)}
          <span className="pointer-events-none absolute right-0 bottom-3 text-[0.65rem] text-mist/70 tabular-nums">
            {values.message.length}/1500
          </span>
          {errorText("message")}
        </div>
      </div>

      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label>
          Company
          <input type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </label>
      </div>

      <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs leading-relaxed text-mist">
          We reply within one working day. Your details are used only to answer this request.
        </p>
        <Button type="submit" disabled={status.state === "submitting"} aria-busy={status.state === "submitting"}>
          {status.state === "submitting" ? (
            <>
              <span className="h-3 w-3 animate-spin rounded-full border border-ink/30 border-t-ink" aria-hidden="true" />
              Sending
            </>
          ) : (
            "Send request"
          )}
        </Button>
      </div>

      <div id={`${uid}-status`} role="status" aria-live="polite" className="mt-6">
        <AnimatePresence mode="wait">
          {status.state === "success" && (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex gap-4 border border-gold/40 bg-gold/[0.06] p-5"
            >
              <span className="mt-0.5 h-2 w-2 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-bone">Request received.</p>
                <p className="mt-1 text-sm text-mist">A member of the studio will contact you within one working day.</p>
              </div>
            </motion.div>
          )}
          {status.state === "error" && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex gap-4 border border-danger/40 bg-danger/[0.06] p-5"
            >
              <span className="mt-0.5 h-2 w-2 shrink-0 rotate-45 bg-danger" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-bone">
                  {status.unavailable ? "Online booking isn't connected yet." : "Your request wasn't sent."}
                </p>
                <p className="mt-1 text-sm text-mist">{status.message}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
