"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { FieldError } from "@/components/enquiry/form-bits";
import { Label, NativeSelect } from "@/components/ui/input";
import { documentsSchema } from "@/lib/validation/profile";
import { SectionActions } from "./section-actions";
import type { SectionFormProps } from "./types";
import { useSectionSave } from "./use-section-save";

type In = z.input<typeof documentsSchema>;

/**
 * Photo + verification documents. Phase 1 is UI only: files are previewed in the browser and never
 * uploaded. Phase 2 uploads to private storage via signed URLs; documents are visible to admins only.
 */
export function DocumentsForm({ draft, nextHref, backHref, submitLabel }: SectionFormProps) {
  const { register, handleSubmit, setValue, setError, formState } = useForm<In>({
    resolver: zodResolver(documentsSchema),
    defaultValues: {
      photo_url: draft.photo_url,
      id_proof_type: draft.id_proof_type as In["id_proof_type"],
      id_proof_uploaded: draft.id_proof_uploaded as true,
      address_proof_uploaded: draft.address_proof_uploaded,
    },
  });
  const { save, pending, serverError, saved } = useSectionSave(setError, nextHref);
  const [preview, setPreview] = useState<string | null>(null);
  useEffect(() => () => void (preview && URL.revokeObjectURL(preview)), [preview]);
  const e = formState.errors;

  return (
    <form onSubmit={handleSubmit((v) => save([{ section: "documents", values: v }]))} noValidate className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Label htmlFor="photo">Photo</Label>
        <div className="flex items-center gap-4">
          <div className="grid size-24 place-items-center overflow-hidden rounded-xl bg-chip text-sm text-muted-foreground">
            {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview, never served */}
            {preview ? <img src={preview} alt="Preview of your photo" className="size-full object-cover" /> : "No photo"}
          </div>
          <div className="flex flex-col gap-1">
            <input
              id="photo"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="text-sm"
              onChange={(ev) => {
                const f = ev.target.files?.[0];
                setPreview(f ? URL.createObjectURL(f) : null);
              }}
            />
            <p className="text-[13px] text-muted-foreground">Clear face, plain background. A clear photo helps students recognise you.</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="id-type">ID proof</Label>
        <NativeSelect id="id-type" {...register("id_proof_type", { setValueAs: (v) => v || undefined })}>
          <option value="">Pick ID type</option>
          <option value="aadhaar_masked">Masked Aadhaar</option>
          <option value="pan">PAN card</option>
          <option value="passport">Passport</option>
          <option value="driving_licence">Driving licence</option>
          <option value="voter_id">Voter ID</option>
        </NativeSelect>
        <FieldError message={e.id_proof_type?.message} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="id-file">Upload ID proof (PDF, JPG or PNG)</Label>
        <input
          id="id-file"
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          className="text-sm"
          onChange={(ev) => setValue("id_proof_uploaded", (!!ev.target.files?.length || draft.id_proof_uploaded) as true, { shouldValidate: formState.isSubmitted })}
        />
        {draft.id_proof_uploaded && <p className="text-[13px] text-success">ID proof already uploaded.</p>}
        <p className="text-[13px] text-muted-foreground">For Aadhaar, upload the masked version (only the last 4 digits visible).</p>
        <FieldError message={e.id_proof_uploaded?.message} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="addr-file">Address proof (optional)</Label>
        <input id="addr-file" type="file" accept=".pdf,.jpg,.jpeg,.png" className="text-sm" onChange={(ev) => setValue("address_proof_uploaded", !!ev.target.files?.length)} />
      </div>
      <p className="rounded-md bg-brand-soft p-3 text-[15px] text-heading">Only our admin team sees your documents. They are never shown on your profile.</p>
      <p className="text-[13px] text-muted-foreground">Uploads aren&apos;t live yet (Phase 2). Files you pick stay in your browser.</p>

      <SectionActions pending={pending} serverError={serverError} saved={saved} backHref={backHref} submitLabel={submitLabel} />
    </form>
  );
}
