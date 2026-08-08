import { AlertTriangle, RefreshCcw } from "lucide-react";

type ErrorStateProps = {
  onRetry: () => void;
};

export default function ErrorState({ onRetry }: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="rounded-3xl border border-red-200/80 bg-red-50/60 p-8 text-center sm:p-10"
    >
      <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-red-600">
        <AlertTriangle className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="text-lg font-semibold tracking-tight text-stone-900">
        Unable to generate your travel plan
      </h3>
      <p className="mx-auto mt-1.5 max-w-md text-sm leading-relaxed text-stone-600">
        Please make sure the backend is running and try again.
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-stone-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-stone-700 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:ring-offset-2"
      >
        <RefreshCcw className="h-4 w-4" aria-hidden="true" />
        Try Again
      </button>
    </div>
  );
}
