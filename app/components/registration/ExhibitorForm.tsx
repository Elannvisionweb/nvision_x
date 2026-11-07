"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, LoaderCircle } from "lucide-react";
import Link from "next/link";
import {
  EXHIBITOR_FIELDS,
  FIELD_GROUPS,
  ORGANISATION_TYPES,
  emptyExhibitorValues,
  validateExhibitor,
  validateField,
  type ExhibitorErrors,
  type ExhibitorField,
  type ExhibitorFieldName,
  type ExhibitorValues,
} from "@/lib/exhibitor";
import { exhibitorRegistration } from "@/content/copy";
import { cta } from "@/content/site";

type Status = "idle" | "submitting" | "success" | "unavailable" | "limited" | "error";

/**
 * Exhibitor expression-of-interest form.
 * - Labels above fields, required markers, inline errors on blur.
 * - On submit: an error summary that links to each invalid field.
 * - Posts JSON to /api/exhibitor (validated again on the server).
 */
export default function ExhibitorForm({ idPrefix }: { idPrefix: string }) {
  const [values, setValues] = useState<ExhibitorValues>(emptyExhibitorValues);
  const [errors, setErrors] = useState<ExhibitorErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [showSummary, setShowSummary] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const id = (name: string) => `${idPrefix}-${name}`;

  const setValue = (field: ExhibitorField, value: string) => {
    setValues((prev) => ({ ...prev, [field.name]: value }));
    if (errors[field.name]) {
      setErrors((prev) => ({ ...prev, [field.name]: validateField(field, value) }));
    }
  };

  const onBlur = (field: ExhibitorField) => {
    const value = values[field.name];
    if (!value && !errors[field.name]) return;
    setErrors((prev) => ({ ...prev, [field.name]: validateField(field, value) }));
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const nextErrors = validateExhibitor(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setShowSummary(true);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setShowSummary(false);
    setStatus("submitting");

    try {
      const response = await fetch("/api/exhibitor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          _hp: honeypotRef.current?.value ?? "",
          _t: startedAt.current ? Date.now() - startedAt.current : 0,
        }),
      });
      if (response.ok) {
        setStatus("success");
        requestAnimationFrame(() => successRef.current?.focus());
        return;
      }
      if (response.status === 422) {
        const data = (await response.json().catch(() => null)) as { errors?: ExhibitorErrors } | null;
        if (data?.errors) {
          setErrors(data.errors);
          setShowSummary(true);
          setStatus("idle");
          requestAnimationFrame(() => summaryRef.current?.focus());
          return;
        }
      }
      setStatus(response.status === 503 ? "unavailable" : response.status === 429 ? "limited" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="rounded-3xl bg-ink p-7 text-cloud outline-none sm:p-9"
      >
        <span className="grid size-14 place-items-center rounded-2xl rounded-br-[1.75rem] bg-lime text-ink">
          <CheckCircle2 className="size-7" aria-hidden="true" />
        </span>
        <h3 className="mt-6 text-2xl font-semibold tracking-[-0.03em]">Expression of interest received</h3>
        <p className="mt-3 max-w-prose text-cloud/80">{exhibitorRegistration.success}</p>
        <p className="mt-6 font-mono text-xs uppercase tracking-[0.12em] text-cloud/60">
          {values.organisationName}
        </p>
      </div>
    );
  }

  const errorEntries = EXHIBITOR_FIELDS.filter((f) => errors[f.name]);

  return (
    <form noValidate onSubmit={onSubmit} aria-describedby={`${id("required-note")}`} aria-busy={status === "submitting"}>
      <p id={id("required-note")} className="mb-6 text-sm text-stone">
        Fields marked <span aria-hidden="true" className="font-semibold text-violet">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      {showSummary && errorEntries.length > 0 ? (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          aria-labelledby={id("summary-title")}
          className="mb-8 rounded-2xl border border-[#c4213a]/30 bg-[#fff4f5] p-5 outline-none focus-visible:ring-2 focus-visible:ring-[#c4213a]"
        >
          <p id={id("summary-title")} className="flex items-center gap-2 font-semibold text-[#9b1328]">
            <AlertCircle className="size-5" aria-hidden="true" />
            Please check {errorEntries.length === 1 ? "1 field" : `${errorEntries.length} fields`}
          </p>
          <ul className="mt-3 grid gap-1.5 pl-7 text-sm">
            {errorEntries.map((field) => (
              <li key={field.name}>
                <a href={`#${id(field.name)}`} className="text-link text-[#9b1328]">
                  {field.kind === "checkbox" ? "Consent" : field.label}: {errors[field.name]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {/* Honeypot for bots — hidden from people and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("hp")}>Leave this field empty</label>
        <input ref={honeypotRef} id={id("hp")} name="company_fax" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-10">
        {FIELD_GROUPS.map((group, gi) => (
          <fieldset key={group.id} className="min-w-0">
            <legend className="mb-5 flex w-full items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-stone">
              <span className="eyebrow-index text-violet">0{gi + 1}</span>
              {group.label}
              <span className="h-px flex-1 bg-ink/10" aria-hidden="true" />
            </legend>
            <div className="grid gap-5 sm:grid-cols-2">
              {EXHIBITOR_FIELDS.filter((f) => f.group === group.id).map((field) => (
                <FieldControl
                  key={field.name}
                  field={field}
                  id={id(field.name)}
                  value={values[field.name]}
                  error={errors[field.name]}
                  onChange={(v) => setValue(field, v)}
                  onBlur={() => onBlur(field)}
                />
              ))}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="mt-10 flex flex-col gap-5 border-t border-ink/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-sm leading-relaxed text-stone">
          Your details are sent only to the nVisionX organising team so they can follow up on this expression of
          interest. The nVisionX ’27{" "}
          <Link href="/privacy" className="text-link text-ink">
            privacy policy
          </Link>{" "}
          is awaiting approval.
        </p>
        <button type="submit" className="btn btn-violet btn-lg w-full sm:w-auto" disabled={status === "submitting"}>
          {status === "submitting" ? (
            <>
              <LoaderCircle className="size-5 animate-[spin_0.9s_linear_infinite]" aria-hidden="true" />
              <span>Submitting…</span>
            </>
          ) : (
            <>
              <span>{cta.exhibitor}</span>
              <ArrowRight className="btn-icon size-5" aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      <div aria-live="polite" className="empty:hidden">
        {status === "unavailable" ? (
          <p className="mt-6 rounded-2xl bg-paper p-5 text-sm text-ink">
            <strong className="font-semibold">Online submissions are not connected yet.</strong> Your details have not
            been sent. Please reach the nVisionX organising team using the details in{" "}
            <Link href="/#contact" className="text-link">
              Contact
            </Link>
            .
          </p>
        ) : null}
        {status === "limited" ? (
          <p className="mt-6 rounded-2xl bg-paper p-5 text-sm text-ink">
            <strong className="font-semibold">Too many attempts from this connection.</strong> Your details are still in
            the form — please wait a few minutes and try again.
          </p>
        ) : null}
        {status === "error" ? (
          <p className="mt-6 rounded-2xl bg-[#fff4f5] p-5 text-sm text-[#9b1328]">
            <strong className="font-semibold">Your form could not be sent.</strong> Nothing you entered has been lost —
            please check your connection and try again.
          </p>
        ) : null}
      </div>
    </form>
  );
}

function FieldControl({
  field,
  id,
  value,
  error,
  onChange,
  onBlur,
}: {
  field: ExhibitorField;
  id: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  onBlur: () => void;
}) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [field.hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ") || undefined;
  const span = field.half ? "" : "sm:col-span-2";
  const common = {
    id,
    name: field.name as ExhibitorFieldName,
    "aria-invalid": error ? (true as const) : undefined,
    "aria-describedby": describedBy,
    "aria-required": field.required || undefined,
    onBlur,
  };

  if (field.kind === "checkbox") {
    return (
      <div className="sm:col-span-2">
        <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
          <input
            {...common}
            type="checkbox"
            className="check"
            checked={value === "yes"}
            onChange={(e) => onChange(e.target.checked ? "yes" : "")}
          />
          <span>
            {field.label}
            {field.required ? <RequiredMark /> : null}
          </span>
        </label>
        {error ? <FieldError id={errorId} message={error} /> : null}
      </div>
    );
  }

  return (
    <div className={span}>
      <label htmlFor={id} className="field-label">
        {field.label}
        {field.required ? <RequiredMark /> : null}
        {field.hint ? (
          <span id={hintId} className="ml-2 font-normal text-stone">
            {field.hint}
          </span>
        ) : null}
      </label>
      {field.kind === "select" ? (
        <select {...common} className="field-control" value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="">Select organisation type</option>
          {ORGANISATION_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      ) : field.kind === "textarea" ? (
        <div className="relative">
          <textarea
            {...common}
            className="field-control pb-8"
            rows={4}
            maxLength={field.maxLength}
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
          <span className="pointer-events-none absolute bottom-3 right-4 font-mono text-[0.6875rem] text-stone" aria-hidden="true">
            {value.length}/{field.maxLength}
          </span>
        </div>
      ) : (
        <input
          {...common}
          type={field.kind}
          className="field-control"
          autoComplete={field.autoComplete}
          inputMode={field.kind === "tel" ? "tel" : field.kind === "email" ? "email" : field.kind === "url" ? "url" : undefined}
          maxLength={field.maxLength}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      {error ? <FieldError id={errorId} message={error} /> : null}
    </div>
  );
}

function RequiredMark() {
  return (
    <>
      <span aria-hidden="true" className="ml-0.5 text-violet">
        *
      </span>
      <span className="sr-only"> (required)</span>
    </>
  );
}

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p id={id} className="field-error">
      <AlertCircle className="mt-px size-4 flex-none" aria-hidden="true" />
      {message}
    </p>
  );
}
