import type { ProfileDraft } from "@/types/account";
import type { Taxonomy } from "@/types/taxonomy";

export type SectionFormProps = {
  draft: ProfileDraft;
  taxonomy: Taxonomy;
  /** Registration wizard: go here after saving. Dashboard editor: omit to stay and show "Saved". */
  nextHref?: string;
  backHref?: string;
  submitLabel?: string;
};
