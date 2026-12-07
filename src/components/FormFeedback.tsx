import { CheckCircle2, AlertCircle } from 'lucide-react';

export function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-500" role="alert">
      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
      <span>{message}</span>
    </p>
  );
}

export function SubmissionReceipt({
  title,
  summary,
  referenceId,
  onReset,
  dark = false,
  accentClass = 'text-emerald-600',
  buttonClass = 'bg-neutral-900 text-white hover:bg-neutral-800',
}: {
  title: string;
  summary: string;
  referenceId: string;
  onReset: () => void;
  dark?: boolean;
  accentClass?: string;
  buttonClass?: string;
}) {
  return (
    <div
      className={`p-6 rounded-lg border ${
        dark
          ? 'bg-white/5 border-white/15 text-neutral-100'
          : 'bg-neutral-50 border-neutral-200 text-neutral-900'
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="flex items-start gap-3">
        <CheckCircle2 className={`w-5 h-5 shrink-0 mt-0.5 ${accentClass}`} />
        <div className="space-y-2 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-base font-semibold">{title}</h4>
            <span className="text-xs font-mono tabular-nums opacity-70">REF {referenceId}</span>
          </div>
          <p className={`text-sm leading-relaxed ${dark ? 'text-neutral-300' : 'text-neutral-600'}`}>
            {summary}
          </p>
          <p className={`text-xs ${dark ? 'text-neutral-400' : 'text-neutral-500'}`}>
            Demo submission recorded locally for preview purposes. No external data was transmitted.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onReset}
              className={`px-4 py-2 text-xs font-medium rounded-md transition-colors ${buttonClass}`}
            >
              Submit Another Enquiry
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
