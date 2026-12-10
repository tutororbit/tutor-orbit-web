import { AlertCircle } from "lucide-react";

export function FieldError({ message, id }: { message?: string; id?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="text-[13px] font-medium text-destructive">
      {message}
    </p>
  );
}

/** Server-error area shown above form buttons. */
export function FormError({ message }: { message?: string | null }) {
  if (!message) return null;
  return (
    <div role="alert" className="flex gap-2 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800">
      <AlertCircle className="size-4 shrink-0 translate-y-0.5" aria-hidden="true" />
      {message}
    </div>
  );
}

export function FormSuccess({ message }: { message?: string | null }) {
  if (!message) return null;
  return (
    <div role="status" className="rounded-md border border-teal-200 bg-success-soft p-3 text-sm text-success">
      {message}
    </div>
  );
}
