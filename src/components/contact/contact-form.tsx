"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useForm, type FieldError } from "react-hook-form";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { contactSchema, serviceOptions, type ContactValues } from "@/lib/contact-schema";

const emptyForm: ContactValues = {
  name: "",
  email: "",
  phone: "",
  organisation: "",
  service: "",
  message: "",
  website: "",
};

const inputClass =
  "w-full rounded-[3px] border border-[#7f8ea3] bg-white px-3.5 text-ink aria-invalid:border-2 aria-invalid:border-[#b42318]";

function Field({
  id,
  label,
  optional = false,
  error,
  className = "",
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: FieldError;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block font-semibold text-navy">
        {label}
        {optional ? <span className="font-normal text-ink"> (optional)</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-[0.95rem] font-medium text-[#b42318]">
          {error.message}
        </p>
      ) : null}
    </div>
  );
}

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: emptyForm,
    mode: "onTouched",
  });

  // Service pages link here with ?service=<slug>. Reading it on the client keeps the page static.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("service");
    const service = services.find((item) => item.slug === slug);
    if (service) setValue("service", service.title);
  }, [setValue]);

  useEffect(() => {
    if (sent) successRef.current?.focus();
  }, [sent]);

  const onSubmit = handleSubmit(async (values) => {
    setFailure(null);
    const fallback = `Your message was not sent. Please try again, or email ${company.email}.`;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (response.ok) {
        reset(emptyForm);
        setSent(true);
        return;
      }

      const body = (await response.json().catch(() => null)) as {
        error?: string;
        fieldErrors?: Partial<Record<keyof ContactValues, string[]>>;
      } | null;

      for (const [field, messages] of Object.entries(body?.fieldErrors ?? {})) {
        if (messages?.[0]) setError(field as keyof ContactValues, { message: messages[0] });
      }
      setFailure(body?.error ?? fallback);
    } catch {
      setFailure(fallback);
    }
  });

  if (sent) {
    return (
      <div className="border-l-4 border-green bg-mist p-6 sm:p-10">
        <CircleCheck aria-hidden="true" className="size-10 text-green" />
        <h3 ref={successRef} tabIndex={-1} className="mt-4 text-2xl font-bold text-navy outline-none">
          Message sent
        </h3>
        <p className="mt-2 text-lg">Thank you. We will reply to the email address you gave us.</p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 min-h-12 rounded-[3px] border-2 border-navy px-6 font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
        >
          Send another message
        </button>
      </div>
    );
  }

  const describe = (field: keyof ContactValues) => ({
    id: field,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
  });

  return (
    <form method="post" onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <Field id="name" label="Name" error={errors.name}>
        <input
          type="text"
          autoComplete="name"
          required
          className={`${inputClass} h-12`}
          {...describe("name")}
          {...register("name")}
        />
      </Field>
      <Field id="email" label="Email" error={errors.email}>
        <input
          type="email"
          autoComplete="email"
          required
          className={`${inputClass} h-12`}
          {...describe("email")}
          {...register("email")}
        />
      </Field>
      <Field id="phone" label="Phone" optional error={errors.phone}>
        <input
          type="tel"
          autoComplete="tel"
          className={`${inputClass} h-12`}
          {...describe("phone")}
          {...register("phone")}
        />
      </Field>
      <Field id="organisation" label="Organisation" optional error={errors.organisation}>
        <input
          type="text"
          autoComplete="organization"
          className={`${inputClass} h-12`}
          {...describe("organisation")}
          {...register("organisation")}
        />
      </Field>
      <Field id="service" label="Service needed" error={errors.service} className="sm:col-span-2">
        <select required className={`${inputClass} h-12`} {...describe("service")} {...register("service")}>
          <option value="">Choose a service</option>
          {serviceOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </Field>
      <Field id="message" label="Message" error={errors.message} className="sm:col-span-2">
        <textarea
          rows={6}
          required
          className={`${inputClass} py-3`}
          {...describe("message")}
          {...register("message")}
        />
      </Field>

      {/* Honeypot: off-screen, skipped by keyboards and screen readers. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="sm:col-span-2">
        <div role="alert">
          {failure ? (
            <p className="mb-5 flex gap-3 border-l-4 border-[#b42318] bg-[#fef3f2] p-4 font-medium text-[#8a1c12]">
              <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
              <span className="min-w-0 break-words">{failure}</span>
            </p>
          ) : null}
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[3px] bg-navy px-8 font-semibold text-white transition-colors hover:bg-blue disabled:opacity-75 sm:w-auto"
        >
          {isSubmitting ? <LoaderCircle aria-hidden="true" className="size-5 animate-spin" /> : null}
          {isSubmitting ? "Sending" : "Send message"}
        </button>
      </div>
    </form>
  );
}
