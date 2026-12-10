import Link from "next/link";
import { FormError, FormSuccess } from "@/components/enquiry/form-bits";
import { Button, buttonVariants } from "@/components/ui/button";

type Props = { pending: boolean; serverError: string | null; saved: boolean; backHref?: string; submitLabel?: string };

export function SectionActions({ pending, serverError, saved, backHref, submitLabel = "Save and continue" }: Props) {
  return (
    <div className="flex flex-col gap-3 border-t pt-4">
      <FormError message={serverError} />
      <FormSuccess message={saved ? "Saved. Changes go live after our team reviews them." : null} />
      <div className="flex gap-2">
        {backHref && (
          <Link href={backHref} className={buttonVariants({ variant: "outline" })}>
            Back
          </Link>
        )}
        <Button type="submit" className="flex-1 sm:flex-none" disabled={pending}>
          {pending ? "Saving…" : submitLabel}
        </Button>
      </div>
    </div>
  );
}
