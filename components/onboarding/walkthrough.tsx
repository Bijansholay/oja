"use client";

import { useEffect, useState } from "react";
import { CircleHelp, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useAuth } from "@/features/auth/auth-context";
import { useI18n } from "@/lib/i18n/context";

const STORAGE_KEY = "oja_walkthrough_completed_v1";

export function Walkthrough() {
  const { isLoading } = useAuth();
  const { t } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);

  const steps = t.guideSteps;

  useEffect(() => {
    if (isLoading) return;
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        const timer = window.setTimeout(() => setIsOpen(true), 700);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // The guide remains available from its button when storage is disabled.
    }
  }, [isLoading]);

  const close = () => {
    setIsOpen(false);
    try { localStorage.setItem(STORAGE_KEY, "true"); } catch {}
  };

  const start = () => {
    setStepIndex(0);
    setIsOpen(true);
  };

  return <>
    <button type="button" onClick={start} aria-label={t.quickGuideLabel} className="fixed z-40 right-4 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] sm:bottom-5 inline-flex items-center gap-2 rounded-full bg-forest px-3.5 py-2.5 text-xs font-semibold text-parchment shadow-dropdown hover:bg-forest-hover">
      <CircleHelp className="h-4 w-4" /><span>{t.guideButton}</span>
    </button>
    {isOpen && <div className="fixed inset-0 z-[80] bg-charcoal/55 p-4 flex items-center justify-center" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="walkthrough-title" className="w-full max-w-md rounded-2xl border border-hairline bg-parchment p-5 sm:p-6 shadow-dropdown">
        <div className="flex items-start justify-between gap-3">
          <p className="text-[11px] uppercase tracking-wider font-bold text-forest">{t.quickGuideLabel} · {stepIndex + 1} {t.of} {steps.length}</p>
          <button type="button" aria-label={t.closeGuide} onClick={close} className="-mt-2 -mr-2 rounded-lg p-2 text-charcoal-muted hover:bg-parchment-soft"><X className="h-4 w-4" /></button>
        </div>
        <div className="mt-4 h-1.5 rounded-full bg-parchment-deep"><div className="h-full rounded-full bg-forest transition-all" style={{ width: `${((stepIndex + 1) / steps.length) * 100}%` }} /></div>
        <h2 id="walkthrough-title" className="mt-5 font-serif text-2xl font-bold text-forest">{steps[stepIndex].title}</h2>
        <p className="mt-2 min-h-20 text-sm leading-relaxed text-charcoal-muted">{steps[stepIndex].body}</p>
        <div className="mt-6 flex items-center justify-between gap-3">
          <button type="button" onClick={close} className="text-xs font-semibold text-charcoal-muted hover:text-charcoal">{t.skipGuide}</button>
          <div className="flex gap-2">
            <button type="button" disabled={stepIndex === 0} onClick={() => setStepIndex((index) => Math.max(0, index - 1))} className="inline-flex items-center gap-1 rounded-lg border border-hairline px-3 py-2.5 text-xs font-semibold disabled:opacity-40"><ChevronLeft className="h-4 w-4" />{t.back}</button>
            {stepIndex < steps.length - 1 ? <button type="button" onClick={() => setStepIndex((index) => index + 1)} className="inline-flex items-center gap-1 rounded-lg bg-forest px-3 py-2.5 text-xs font-semibold text-parchment">{t.next}<ChevronRight className="h-4 w-4" /></button> : <button type="button" onClick={close} className="rounded-lg bg-forest px-4 py-2.5 text-xs font-semibold text-parchment">{t.finish}</button>}
          </div>
        </div>
      </section>
    </div>}
  </>;
}
