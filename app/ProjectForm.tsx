"use client";

import { useRef, useState } from "react";
import { profile } from "@/constants";

const SERVICES = [
  "AI automation & agents",
  "API & platform integration",
  "Solution architecture",
  "Technical consulting",
];
const TOOLS = [
  "ServiceNow",
  "Jira",
  "Slack",
  "Salesforce",
  "HubSpot",
  "Google Workspace",
  "Microsoft 365",
  "An internal / custom API",
  "Other",
];
const TIMELINES = ["As soon as possible", "Within a month", "1 to 3 months", "Just exploring"];
const BUDGETS = ["Under $1k", "$1k to $5k", "$5k to $15k", "$15k+", "Not sure"];

const Choice = ({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    aria-pressed={selected}
    onClick={onClick}
    className={`rounded-lg px-3 py-2 text-left text-sm transition-[background-color,box-shadow,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] motion-reduce:active:scale-100 ${
      selected ? "bg-ink text-bg" : "bg-soft hover:shadow-[0_0_0_1px_var(--muted)]"
    }`}
  >
    {label}
  </button>
);

export default function ProjectForm({
  label,
  primary = true,
  className = "",
}: {
  label: string;
  primary?: boolean;
  className?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState(0);
  const [service, setService] = useState("");
  const [custom, setCustom] = useState<string | null>(null); // null = not typing a custom request
  const need = custom !== null ? custom.trim() : service;
  const [tools, setTools] = useState<string[]>([]);
  const [timeline, setTimeline] = useState("");
  const [budget, setBudget] = useState("");

  const open = () => {
    setStep(0);
    dialog.current?.showModal();
  };
  const toggleTool = (t: string) =>
    setTools((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));

  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, need, tools: tools.join(", "), timeline, budget }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || "Could not send");
      setStep(4);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send");
    } finally {
      setSending(false);
    }
  };

  const steps = [
    {
      title: "What do you need help with?",
      done: !!need,
      body: (
        <div className="grid gap-2">
          {SERVICES.map((s) => (
            <Choice
              key={s}
              label={s}
              selected={custom === null && service === s}
              onClick={() => {
                setService(s);
                setCustom(null);
              }}
            />
          ))}
          <Choice label="Type your request" selected={custom !== null} onClick={() => setCustom(custom ?? "")} />
          {custom !== null && (
            <input
              autoFocus
              value={custom}
              onChange={(e) => setCustom(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && need && setStep(1)}
              aria-label="Your request"
              placeholder="e.g. Sync Salesforce leads into our ticketing system"
              className="step-in w-full rounded-lg bg-soft px-3 py-2 text-sm"
            />
          )}
        </div>
      ),
    },
    {
      title: "Which tools are involved?",
      hint: "Pick any that apply.",
      done: tools.length > 0,
      body: (
        <div className="grid grid-cols-2 gap-2">
          {TOOLS.map((t) => (
            <Choice key={t} label={t} selected={tools.includes(t)} onClick={() => toggleTool(t)} />
          ))}
        </div>
      ),
    },
    {
      title: "Timeline and budget",
      done: !!timeline,
      body: (
        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-sm font-medium" id="timeline-label">Timeline</p>
            <div className="grid grid-cols-2 gap-2" role="group" aria-labelledby="timeline-label">
              {TIMELINES.map((t) => (
                <Choice key={t} label={t} selected={timeline === t} onClick={() => setTimeline(t)} />
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium" id="budget-label">
              Budget <span className="font-normal text-muted">(optional)</span>
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3" role="group" aria-labelledby="budget-label">
              {BUDGETS.map((b) => (
                <Choice key={b} label={b} selected={budget === b} onClick={() => setBudget(b)} />
              ))}
            </div>
          </div>
        </div>
      ),
    },
  ];

  const input = "w-full rounded-lg bg-soft px-3 py-2 text-sm";

  return (
    <>
      <button type="button" onClick={open} className={`btn ${primary ? "btn-primary" : "btn-ghost"} ${className}`}>
        {label}
      </button>

      <dialog
        ref={dialog}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="w-[min(32rem,calc(100vw-2rem))] rounded-xl bg-surface p-0 text-ink shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm"
      >
        <div className="p-6">
          <div className="flex items-center justify-between">
            <p className="text-xs text-muted tabular-nums">
              {step < 4 ? `Step ${step + 1} of 4` : "Done"}
            </p>
            <button
              type="button"
              aria-label="Close"
              onClick={() => dialog.current?.close()}
              className="-mr-2 flex h-9 w-9 items-center justify-center rounded-md text-muted hover:bg-soft hover:text-ink"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <div className="mt-2 h-1 rounded-full bg-soft">
            <div
              className="h-1 origin-left rounded-full bg-ink transition-transform duration-[250ms] ease-[var(--ease-in-out)]"
              style={{ transform: `scaleX(${Math.min(step + 1, 4) / 4})` }}
            />
          </div>

          <div key={step} className="step-in">
          {step < 3 && (
            <>
              <h2 className="mt-5 text-lg font-semibold tracking-tight">{steps[step].title}</h2>
              {steps[step].hint && <p className="mt-1 text-sm text-muted">{steps[step].hint}</p>}
              <div className="mt-4">{steps[step].body}</div>
              <div className="mt-6 flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className={`btn btn-ghost ${step === 0 ? "invisible" : ""}`}
                >
                  Back
                </button>
                <button
                  type="button"
                  disabled={!steps[step].done}
                  onClick={() => setStep(step + 1)}
                  className="btn btn-primary disabled:opacity-40"
                >
                  Continue
                </button>
              </div>
            </>
          )}

          {step === 3 && (
            <form onSubmit={submit} className="mt-5 space-y-3">
              <h2 className="text-lg font-semibold tracking-tight">How do I reach you?</h2>
              <label className="block text-sm font-medium">
                Name
                <input name="name" required autoComplete="name" className={`${input} mt-1.5 font-normal`} />
              </label>
              <label className="block text-sm font-medium">
                Work email
                <input name="email" type="email" required placeholder="you@company.com" autoComplete="email" className={`${input} mt-1.5 font-normal`} />
              </label>
              {/* honeypot for bots; hidden from people and screen readers */}
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
              <label className="block text-sm font-medium">
                Project details <span className="font-normal text-muted">(optional)</span>
                <textarea
                  name="details"
                  rows={4}
                  placeholder="What do you do by hand today? What should happen instead?"
                  className={`${input} mt-1.5 font-normal`}
                />
              </label>
              {error && (
                <p role="alert" className="text-sm text-[#e40014] dark:text-[#ff6568]">
                  {error}. You can also email me at{" "}
                  <a href={`mailto:${profile.email}`} className="underline underline-offset-4">
                    {profile.email}
                  </a>
                  .
                </p>
              )}
              <div className="flex justify-between pt-3">
                <button type="button" onClick={() => setStep(2)} className="btn btn-ghost">
                  Back
                </button>
                <button type="submit" disabled={sending} className="btn btn-primary disabled:opacity-60">
                  {sending ? "Sending…" : "Send project details"}
                </button>
              </div>
            </form>
          )}

          {step === 4 && (
            <div className="mt-5">
              <svg viewBox="0 0 24 24" className="check-draw mb-3 h-10 w-10 rounded-full bg-soft p-2 text-live" aria-hidden>
                <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} />
              </svg>
              <h2 className="text-lg font-semibold tracking-tight">Got it, thanks!</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Your project details are in my inbox. I&apos;ll reply to the email you gave me.
              </p>
            </div>
          )}
          </div>
        </div>
      </dialog>
    </>
  );
}
