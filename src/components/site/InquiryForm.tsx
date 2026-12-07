import { useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { Calculator, CheckCircle2, Loader2, MessageSquare, Wrench } from "lucide-react";
import { company, contact } from "@/lib/content";
import { inquirySchema, submitInquiry, type Inquiry } from "@/lib/contact";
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

/**
 * The original contact form: inquiry type as icon tiles, then the original fields. Submissions
 * are routed server-side by type.
 */
export function InquiryForm({
  compact,
  onDone,
  initialType,
  hideType,
}: {
  compact?: boolean;
  onDone?: () => void;
  initialType?: string | undefined;
  /** Hide the type selector when the page provides its own (the type still comes from initialType). */
  hideType?: boolean;
}) {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [type, setType] = useState<string>(initialType ?? contact.inquiryDefault);

  useEffect(() => {
    if (initialType) setType(initialType);
  }, [initialType]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const parsed = inquirySchema.safeParse({ ...raw, inquiry: type });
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
        setType(contact.inquiryDefault);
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
        {contact.submit}
        {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
      </button>
    </form>
  );
}
