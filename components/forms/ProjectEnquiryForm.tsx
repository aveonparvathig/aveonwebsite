"use client";

import { useId, useRef, useState } from "react";
import { useForm, type FieldErrors } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { projectEnquirySchema, type ProjectEnquiryInput } from "@/lib/validations";
import { useAnalytics } from "@/hooks/useAnalytics";
import { EventType } from "@/lib/analytics";
import { trackConversion } from "@/lib/analytics-conversions";
import { getAttribution } from "@/lib/attribution";

// Enquiry form for the software development ad landing page. Same shape as the
// short demo form on the ERP landing pages: three fields on phones, the optional
// ones behind a link, and the browser allowed to autofill.

// text-base on mobile prevents iOS Safari's auto-zoom-on-focus (triggered below 16px).
const fieldClass =
  "w-full rounded-xl border border-navy-400 bg-white px-4 py-3 text-base sm:text-[15px] text-navy-900 transition hover:border-primary-500 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-100";
const labelClass = "mb-1.5 block text-[13px] font-bold text-navy-700";
const errorClass = "mt-1 text-xs text-red-600";

const FORM_NAME = "project_enquiry";

/** `service` is the landing page's key (softwareVariants), sent with the lead. */
export default function ProjectEnquiryForm({ service }: { service?: string }) {
  const uid = useId();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [moreOpen, setMoreOpen] = useState(false);
  const started = useRef(false);
  const { trackEvent, trackLead } = useAnalytics();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProjectEnquiryInput>({ resolver: zodResolver(projectEnquirySchema) });

  // First interaction with the form, reported once per page view.
  function handleFormFocus() {
    if (started.current) return;
    started.current = true;
    trackEvent(EventType.FORM_START, { form_name: FORM_NAME });
  }

  async function onSubmit(data: ProjectEnquiryInput) {
    setStatus("submitting");
    trackEvent(EventType.FORM_SUBMIT, { form_name: FORM_NAME });

    try {
      const res = await fetch("/api/project-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, service, attribution: getAttribution() }),
      });
      if (!res.ok) throw new Error(await res.text());

      setStatus("success");
      trackLead({
        leadType: "form",
        source: "project_enquiry_form",
        value: 50,
        properties: { form_name: FORM_NAME, ...(service ? { service } : {}) },
      });
      // Paid-channel conversion (Google Ads + Meta), same lead action as the demo form.
      trackConversion("project_lead", 50);
      reset();
    } catch (error) {
      setStatus("error");
      trackEvent(EventType.FORM_ERROR, {
        form_name: FORM_NAME,
        error_message: error instanceof Error ? error.message : "Unknown error",
      });
    }
  }

  // Submit pressed with a field failing validation: nothing reaches the server.
  function onInvalid(formErrors: FieldErrors<ProjectEnquiryInput>) {
    trackEvent(EventType.FORM_INVALID, {
      form_name: FORM_NAME,
      invalid_fields: Object.keys(formErrors).join(","),
    });
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-primary-100 bg-primary-50 p-8 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-white">
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </span>
        <h3 className="mt-4 font-heading text-xl font-bold text-navy-900">Enquiry received</h3>
        <p className="mt-2 text-sm text-navy-600">
          Our team will reach out within one business day to talk through your project.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 text-sm font-semibold text-primary-600 hover:text-primary-700"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  // Phone layout: the optional fields sit behind a link until it is tapped or one
  // of them fails validation, so the error is never hidden.
  const tucked = !(moreOpen || Boolean(errors.email || errors.requirement));

  return (
    <form
      onSubmit={handleSubmit(onSubmit, onInvalid)}
      onFocusCapture={handleFormFocus}
      noValidate
      autoComplete="on"
      className="flex flex-col gap-4"
    >
      {/* Honeypot */}
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden {...register("website")} />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className={labelClass}>Name</label>
          <input id={`${uid}-name`} autoComplete="name" className={fieldClass} {...register("name")} />
          {errors.name && <p className={errorClass}>{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor={`${uid}-phone`} className={labelClass}>Contact number</label>
          <input id={`${uid}-phone`} type="tel" autoComplete="tel" className={fieldClass} {...register("phone")} />
          {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor={`${uid}-company`} className={labelClass}>Company or organisation</label>
        <input id={`${uid}-company`} autoComplete="organization" className={fieldClass} {...register("company")} />
        {errors.company && <p className={errorClass}>{errors.company.message}</p>}
      </div>

      <div className={`${tucked ? "hidden sm:flex" : "flex"} flex-col gap-4`}>
        <div>
          <label htmlFor={`${uid}-email`} className={labelClass}>Work email (optional)</label>
          <input id={`${uid}-email`} type="email" autoComplete="email" className={fieldClass} {...register("email")} />
          {errors.email && <p className={errorClass}>{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor={`${uid}-requirement`} className={labelClass}>What do you need built? (optional)</label>
          <textarea id={`${uid}-requirement`} rows={3} autoComplete="off" className={`${fieldClass} resize-y`} {...register("requirement")} />
          {errors.requirement && <p className={errorClass}>{errors.requirement.message}</p>}
        </div>
      </div>

      {tucked && (
        <button
          type="button"
          onClick={() => setMoreOpen(true)}
          className="-my-1 min-h-11 self-start text-left text-sm font-bold text-primary-700 underline underline-offset-2 sm:hidden"
        >
          Add email and project details (optional)
        </button>
      )}

      {status === "error" && (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          Something went wrong. Please try again, or call us directly.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-xl bg-primary-700 py-3.5 text-base font-extrabold text-white transition-colors hover:bg-primary-800 disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Send My Enquiry"}
      </button>
    </form>
  );
}
