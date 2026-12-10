import type { Metadata } from "next";
import { Lock, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { enquiryBadge, enquiryLabel } from "@/components/dashboard/enquiry-summary";
import { FollowUpPanel } from "@/components/dashboard/follow-up-panel";
import { UnlockPanel } from "@/components/dashboard/unlock-panel";
import { buttonVariants } from "@/components/ui/button";
import { getMyAccount, getMyEnquiry } from "@/lib/api/dashboard";
import { coins, formatDateTime, formatPhone, modeLabel, timeLabel } from "@/lib/utils/format";

export const metadata: Metadata = { title: "Enquiry" };

export default async function EnquiryDetailPage({ params }: PageProps<"/dashboard/enquiries/[id]">) {
  const { id } = await params;
  const n = Number(id);
  if (!Number.isInteger(n) || n <= 0) notFound();
  const [e, account] = await Promise.all([getMyEnquiry(n), getMyAccount()]);
  if (!e) notFound();
  const costLabel = coins(e.unlock_cost, e.kind === "direct" ? "[DIRECT]" : "[SHARED]");
  const spots = e.unlock_limit - e.unlock_count;

  return (
    <div className="flex flex-col gap-5">
      <Link href="/dashboard/enquiries" className="text-sm font-semibold">
        ← All enquiries
      </Link>
      <div className="flex flex-col gap-1">
        <h1 className="text-[26px] md:text-[32px]">{e.contact ? e.contact.name : enquiryLabel(e)}</h1>
        <p className="text-sm text-muted-foreground">
          Enquiry #{e.id} · Received {formatDateTime(e.received_at)} · Mobile verified · Checked by our team · <strong>{enquiryBadge(e)}</strong>
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <div className="flex flex-col gap-5">
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 rounded-lg border p-5 text-[15px]">
            <dt className="text-muted-foreground">Class</dt>
            <dd className="font-medium">
              {e.level.name}
              {e.board && ` · ${e.board.name}`}
            </dd>
            <dt className="text-muted-foreground">Subject</dt>
            <dd className="font-medium">{e.subjects.map((s) => s.name).join(", ")}</dd>
            <dt className="text-muted-foreground">Mode</dt>
            <dd className="font-medium">{modeLabel[e.mode]}</dd>
            <dt className="text-muted-foreground">Area</dt>
            <dd className="font-medium">
              {e.locality}, {e.city.name}
            </dd>
            <dt className="text-muted-foreground">Preferred time</dt>
            <dd className="font-medium">{e.preferred_times.map((t) => timeLabel[t]).join(", ")}</dd>
          </dl>
          {e.message && <blockquote className="border-l-4 border-brand/40 pl-4 text-[15px] text-text-2 italic">&ldquo;{e.message}&rdquo;</blockquote>}

          {e.contact ? (
            <>
              <div className="flex flex-col gap-3 rounded-lg border border-teal-200 bg-success-soft p-5">
                <p className="font-semibold text-heading">Contact details</p>
                <p className="text-[15px]">
                  {e.contact.name} · {formatPhone(e.contact.phone)}
                  {e.contact.email && ` · ${e.contact.email}`}
                </p>
                <div className="flex flex-wrap gap-2">
                  <a href={`tel:+91${e.contact.phone}`} className={buttonVariants()}>
                    <Phone className="size-4" aria-hidden="true" />
                    Call {formatPhone(e.contact.phone)}
                  </a>
                  <a href={`https://wa.me/91${e.contact.phone}`} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "outline" })}>
                    <MessageCircle className="size-4" aria-hidden="true" />
                    WhatsApp
                  </a>
                </div>
              </div>
              <FollowUpPanel id={e.id} status={e.follow_up} hired={e.is_hired_by_me} />
            </>
          ) : (
            <div className="flex flex-col gap-3 rounded-lg border p-5">
              <p className="flex items-center gap-2 font-semibold text-heading">
                <Lock className="size-4" aria-hidden="true" />
                Name, phone and email are locked
              </p>
              {e.state === "open" ? (
                <p className="text-[15px] text-text-2">
                  {e.kind === "direct" ? `This student chose you, so it costs ${costLabel} coins.` : `This is a matching lead, so it costs ${costLabel} coins.`} After {e.unlock_limit} teachers
                  unlock, the enquiry closes. Your balance: {account.coins.total.toLocaleString("en-IN")} coins (free coins are used first).
                </p>
              ) : (
                <p className="text-[15px] text-text-2">This enquiry is closed. {e.state === "filled" ? "The student has found a tutor." : `${e.unlock_limit} teachers have already unlocked it.`}</p>
              )}
              <UnlockPanel id={e.id} costLabel={costLabel} canUnlock={e.state === "open" && account.status === "approved"} />
              {e.state === "open" && account.status !== "approved" && (
                <p className="text-[13px] text-muted-foreground">You can unlock enquiries once your profile is approved.</p>
              )}
            </div>
          )}
        </div>
        <aside className="rounded-lg border p-5">
          <h2 className="text-lg">Unlock progress</h2>
          <p className="mt-2 text-[15px]">
            Teachers unlocked{" "}
            <strong>
              {e.unlock_count} of {e.unlock_limit}
            </strong>
          </p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-chip" aria-hidden="true">
            <div className="h-full bg-brand" style={{ width: `${(e.unlock_count / e.unlock_limit) * 100}%` }} />
          </div>
          <p className="mt-2 text-[13px] text-muted-foreground">{e.state === "open" ? `${spots} spots left. ` : ""}Closes at 5 unlocks, or as soon as someone is hired.</p>
        </aside>
      </div>
    </div>
  );
}
