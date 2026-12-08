import { useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import {
  Calculator,
  CheckCircle2,
  ChevronDown,
  Loader2,
  MessageSquare,
  Wrench,
} from "lucide-react";
import { company, contact } from "@/lib/content";
import { inquirySchema, submitInquiry, type Inquiry } from "@/lib/contact";
import { facilityTypes, maintenanceTeamOptions, needs, roles } from "@/lib/service";
import { buttonClass } from "./button";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "sent" | "not_configured" | "send_failed";
type Errors = Partial<Record<keyof Inquiry, string>>;

const icons: Record<string, ReactNode> = {
  General: <MessageSquare className="h-5 w-5" />,
  Accounting: <Calculator className="h-5 w-5" />,
  "Service and Repair": <Wrench className="h-5 w-5" />,
};

const control =
  "mt-2 block w-full rounded-md border border-input bg-white px-4 text-base text-ink outline-none transition-[border-color,box-shadow] duration-150 hover:border-ink/40 focus:border-brand focus:shadow-[0_0_0_3px_rgb(0_85_165/0.15)] aria-[invalid=true]:border-destructive";

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string | undefined;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

function Select({
  id,
  name,
  options,
  placeholder,
  ...rest
}: {
  id: string;
  name: string;
  options: readonly string[];
  placeholder: string;
  "aria-invalid"?: boolean | undefined;
  "aria-describedby"?: string | undefined;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        name={name}
        defaultValue=""
        className={cn(control, "h-12 appearance-none pr-10 invalid:text-muted-foreground")}
        {...rest}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 mt-1 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
    </div>
  );
}

/**
 * The contact form: inquiry type as icon tiles, then what the visitor needs and who they are, so
 * the Service Department can qualify and prioritise requests. Submissions are routed server-side
 * by type. Accounting inquiries skip the facility questions.
 */
export function InquiryForm({
  compact,
  onDone,
  initialType,
  initialNeed,
  hideType,
}: {
  compact?: boolean;
  onDone?: () => void;
  initialType?: string | undefined;
  initialNeed?: string | undefined;
  /** Hide the type selector when the page provides its own (the type still comes from initialType). */
  hideType?: boolean;
}) {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [type, setType] = useState<string>(initialType ?? contact.inquiryDefault);
  const [need, setNeed] = useState<string>(initialNeed ?? "");
  const qualify = type !== "Accounting";
  const service = type === "Service and Repair";

  useEffect(() => {
    if (initialType) setType(initialType);
  }, [initialType]);
  useEffect(() => {
    if (initialNeed) setNeed(initialNeed);
  }, [initialNeed]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const parsed = inquirySchema.safeParse({ ...raw, inquiry: type, need: qualify ? need : "" });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Inquiry;
        next[key] ??= issue.message;
      }
      setErrors(next);
      form.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const res = await submitInquiry({ data: parsed.data });
      if (res.ok) {
        setStatus("sent");
        form.reset();
        setType(initialType ?? contact.inquiryDefault);
        setNeed("");
      } else setStatus(res.reason);
    } catch {
      setStatus("send_failed");
    }
  };

  const aria = (k: keyof Inquiry) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${id(k)}-error` : undefined,
  });

  if (status === "sent") {
    return (
      <div
        role="status"
        className="flex min-h-[18rem] flex-col items-center justify-center text-center"
      >
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-soft text-brand">
          <CheckCircle2 className="h-7 w-7" />
        </span>
        <p className="t-section mt-5 text-[1.75rem]">Thank you.</p>
        <p className="mt-3 max-w-sm text-text">
          Your request is on its way to our team. For anything urgent, call{" "}
          <a href={company.phoneHref} className="font-semibold text-brand">
            {company.phone}
          </a>
          .
        </p>
        <div className="mt-6 flex gap-3">
          <button type="button" onClick={() => setStatus("idle")} className={buttonClass.outline}>
            {contact.title}
          </button>
          {onDone && (
            <button type="button" onClick={onDone} className={buttonClass.dark}>
              Close
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className={compact ? "space-y-5" : "space-y-6"}>
      <fieldset hidden={hideType}>
        <legend className="text-sm font-semibold text-ink">{contact.inquiryLabel}</legend>
        <div className="mt-2.5 grid grid-cols-3 overflow-hidden rounded-md border border-input">
          {contact.inquiryTypes.map((t) => {
            const on = type === t;
            return (
              <label
                key={t}
                className={cn(
                  compact ? "py-3" : "py-4",
                  "relative flex cursor-pointer flex-col items-center gap-2 border-l px-2 text-center text-[0.8125rem] font-semibold transition-colors first:border-l-0 has-[:focus-visible]:outline-2 has-[:focus-visible]:-outline-offset-2 has-[:focus-visible]:outline-brand sm:text-sm",
                  on ? "bg-brand text-white" : "bg-white text-text hover:bg-surface hover:text-ink",
                )}
              >
                <input
                  type="radio"
                  name="inquiry-type"
                  value={t}
                  checked={on}
                  onChange={() => setType(t)}
                  className="sr-only"
                />
                <span className={on ? "text-white" : "text-brand"}>{icons[t]}</span>
                {t}
              </label>
            );
          })}
        </div>
      </fieldset>

      {qualify && (
        <fieldset>
          <legend className="text-sm font-semibold text-ink">What do you need?</legend>
          <div className="mt-2.5 grid grid-cols-2 gap-2 lg:grid-cols-4">
            {needs.map((n) => {
              const on = need === n.id;
              return (
                <label
                  key={n.id}
                  className={cn(
                    "flex cursor-pointer flex-col rounded-md border px-3.5 py-3 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand",
                    on
                      ? "border-brand bg-brand-soft shadow-[inset_0_0_0_1px_var(--brand)]"
                      : "border-input bg-white hover:border-ink/40",
                  )}
                >
                  <input
                    type="radio"
                    name="need-choice"
                    value={n.id}
                    checked={on}
                    onChange={() => setNeed(n.id)}
                    className="sr-only"
                  />
                  <span className="text-sm font-semibold leading-snug text-ink">{n.label}</span>
                  {!compact && (
                    <span className="mt-0.5 text-xs text-muted-foreground">{n.short}</span>
                  )}
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={id("firstName")} label={contact.fields.firstName} error={errors.firstName}>
          <input
            id={id("firstName")}
            name="firstName"
            autoComplete="given-name"
            className={cn(control, "h-12")}
            {...aria("firstName")}
          />
        </Field>
        <Field id={id("lastName")} label={contact.fields.lastName} error={errors.lastName}>
          <input
            id={id("lastName")}
            name="lastName"
            autoComplete="family-name"
            className={cn(control, "h-12")}
            {...aria("lastName")}
          />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={id("email")} label={contact.fields.email} error={errors.email}>
          <input
            id={id("email")}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            className={cn(control, "h-12")}
            {...aria("email")}
          />
        </Field>
        {qualify && (
          <Field id={id("phone")} label={service ? "Phone*" : "Phone"} error={errors.phone}>
            <input
              id={id("phone")}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              className={cn(control, "h-12")}
              {...aria("phone")}
            />
          </Field>
        )}
      </div>
      {qualify && (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              id={id("company")}
              label={service ? "Company*" : "Company"}
              error={errors.company}
            >
              <input
                id={id("company")}
                name="company"
                autoComplete="organization"
                className={cn(control, "h-12")}
                {...aria("company")}
              />
            </Field>
            <Field id={id("role")} label="Job title" error={errors.role}>
              <Select id={id("role")} name="role" options={roles} placeholder="Select" />
            </Field>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <Field id={id("facility")} label="Type of facility" error={errors.facility}>
              <Select
                id={id("facility")}
                name="facility"
                options={facilityTypes}
                placeholder="Select"
              />
            </Field>
            <Field id={id("location")} label="Facility location" error={errors.location}>
              <input
                id={id("location")}
                name="location"
                autoComplete="address-level2"
                placeholder="City"
                className={cn(control, "h-12 placeholder:text-muted-foreground/70")}
                {...aria("location")}
              />
            </Field>
            <Field
              id={id("maintenanceTeam")}
              label="Maintenance team on site?"
              error={errors.maintenanceTeam}
            >
              <Select
                id={id("maintenanceTeam")}
                name="maintenanceTeam"
                options={maintenanceTeamOptions}
                placeholder="Select"
              />
            </Field>
          </div>
        </>
      )}
      <Field id={id("comments")} label={contact.fields.comments} error={errors.comments}>
        <textarea
          id={id("comments")}
          name="comments"
          rows={compact ? 2 : 4}
          className={cn(control, "resize-y py-3")}
          {...aria("comments")}
        />
      </Field>
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {(status === "not_configured" || status === "send_failed") && (
        <p
          role="alert"
          className="rounded-md border border-destructive/25 bg-destructive/5 px-4 py-3 text-sm"
        >
          We couldn't send your message online. Please call{" "}
          <a
            href={company.phoneHref}
            className="font-semibold text-brand underline underline-offset-2"
          >
            {company.phone}
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className={cn(
          buttonClass.primary,
          "w-full px-10 disabled:opacity-60",
          !compact && "sm:w-auto",
        )}
      >
        {service ? "Request Service" : contact.submit}
        {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
      </button>
    </form>
  );
}
