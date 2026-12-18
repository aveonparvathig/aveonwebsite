"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactInput } from "@/lib/validations";
import { useFormLock } from "@/components/forms/FormLockContext";
import { useAnalytics } from "@/hooks/useAnalytics";
import { EventType } from "@/lib/analytics";
import { trackConversion } from "@/lib/analytics-conversions";
import { getAttribution } from "@/lib/attribution";

// text-base on mobile prevents iOS Safari's auto-zoom-on-focus (triggered below 16px); sm: restores the original size on larger screens.
const inputClass =
  "w-full rounded-xl border border-navy-200 bg-navy-50/50 px-4 py-3.5 text-base sm:text-sm text-navy-900 placeholder:text-navy-400 transition hover:border-primary-300 focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100";

interface ContactFormProps {
  /** Subject to prefill when the form opens in the popup, where the page URL carries no `?subject=`. */
  defaultSubject?: string;
}

export default function ContactForm({ defaultSubject }: ContactFormProps = {}) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const { trackEvent, trackLead } = useAnalytics();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
  });

  // Pre-fill the subject when arriving via a link like /contact?subject=Application:%20Role
  // (read on mount rather than via useSearchParams so this component doesn't need a Suspense boundary).
  useEffect(() => {
    const subject = defaultSubject ?? new URLSearchParams(window.location.search).get("subject");
    if (subject) setValue("subject", subject);
  }, [setValue, defaultSubject]);

  const messageRef = useRef<HTMLTextAreaElement | null>(null);
  const { ref: registerMessageRef, ...messageField } = register("message");

  const resetMessageHeight = useCallback(() => {
    if (messageRef.current) messageRef.current.style.height = "";
  }, []);

  const autoResizeMessage = useCallback((el: HTMLTextAreaElement) => {
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 260)}px`;
  }, []);

  const watchedData = watch();
  const isDirty = Object.entries(watchedData).some(([k, v]) => k !== "website" && typeof v === "string" && v.trim() !== "");
  const clearSelf = useCallback(() => {
    reset();
    setStatus("idle");
    resetMessageHeight();
  }, [reset, resetMessageHeight]);
  const { isLocked, clearOther } = useFormLock("contact", isDirty, clearSelf);

  // Track form start (first interaction)
  const handleFormFocus = useCallback(() => {
    if (status === "idle" && isDirty === false) {
      trackEvent(EventType.FORM_START, {
        form_name: "contact_form",
      });
    }
    isLocked && clearOther();
  }, [status, isDirty, isLocked, clearOther, trackEvent]);

  async function onSubmit(data: ContactInput) {
    setStatus("submitting");

    // Track form submission attempt
    trackEvent(EventType.FORM_SUBMIT, {
      form_name: "contact_form",
      subject: data.subject,
    });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, attribution: getAttribution() }),
      });
      if (!res.ok) throw new Error(await res.text());
      setStatus("success");

      // Track successful lead capture
      trackLead({
        leadType: "form",
        source: "contact_form",
        value: 20,
        properties: {
          subject: data.subject,
          message_length: data.message.length,
        },
      });

      // Track contact click event
      trackEvent(EventType.CONTACT_CLICK, {
        form_name: "contact_form",
        subject: data.subject,
      });

      // Fire paid-channel conversion (Google Ads + Meta)
      trackConversion("contact_lead", 20);

      reset();
      resetMessageHeight();
    } catch (error) {
      setStatus("error");

      // Track form error
      trackEvent(EventType.FORM_ERROR, {
        form_name: "contact_form",
        error_message: error instanceof Error ? error.message : "Unknown error",
      });
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-primary-100 bg-primary-50 p-8 text-center">
        <h3 className="font-heading text-xl font-bold text-navy-900">
          Message sent!
        </h3>
        <p className="mt-2 text-sm text-navy-600">
          Thanks for reaching out: we&apos;ll get back to you shortly.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 text-sm font-semibold text-primary-600 hover:text-primary-700"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <div className="relative flex flex-1 flex-col">
      <div className="flex flex-1 flex-col">
    <form onSubmit={handleSubmit(onSubmit)} onFocusCapture={handleFormFocus} noValidate autoComplete="off" className="flex flex-1 flex-col justify-between gap-4">
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
        {...register("website")}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <input placeholder="Name *" aria-label="Name" autoComplete="off" className={inputClass} {...register("name")} />
          {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
        </div>
        <div>
          <input placeholder="Email *" aria-label="Email" type="email" autoComplete="off" className={inputClass} {...register("email")} />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <input placeholder="Phone *" aria-label="Phone" type="tel" autoComplete="off" className={inputClass} {...register("phone")} />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
        </div>
        <div>
          <input placeholder="Subject *" aria-label="Subject" autoComplete="off" className={inputClass} {...register("subject")} />
          {errors.subject && <p className="mt-1 text-xs text-red-600">{errors.subject.message}</p>}
        </div>
      </div>

      <div>
        <textarea
          placeholder="Your message *"
          aria-label="Your message"
          rows={3}
          autoComplete="off"
          className={`${inputClass} resize-none overflow-y-auto transition-[height] duration-150`}
          {...messageField}
          ref={(el) => {
            registerMessageRef(el);
            messageRef.current = el;
          }}
          onInput={(e) => autoResizeMessage(e.currentTarget)}
        />
        {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>}
      </div>

      {status === "error" && (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          Something went wrong. Please try again, or email us directly.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-full bg-gradient-to-br from-primary-600 to-primary-700 hover:to-primary-600 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-600 disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Send Message"}
      </button>
    </form>
      </div>
    </div>
  );
}
