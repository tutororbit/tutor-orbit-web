import Link from "next/link";
import type { TeacherAccount } from "@/types/account";
import { cn } from "@/lib/utils/cn";

const COPY: Record<TeacherAccount["status"], { title: string; text: string; tone: "info" | "warn" | "ok" } | null> = {
  draft: { title: "Finish your profile", text: "Complete the remaining steps and submit your profile for review. It won't appear in search until it's approved.", tone: "info" },
  pending: { title: "Your profile is under review", text: "Our team checks every new profile. You can still edit it while you wait. We'll text and email you when it's live.", tone: "info" },
  approved: null,
  rejected: { title: "Changes needed", text: "Our team couldn't approve your profile yet.", tone: "warn" },
  suspended: { title: "Your profile is suspended", text: "Your profile is hidden from students. Contact support if you think this is a mistake.", tone: "warn" },
};

export function StatusBanner({ account }: { account: TeacherAccount }) {
  if (account.is_paused) {
    return (
      <div className="rounded-lg border border-highlight bg-highlight/10 p-4">
        <p className="font-semibold text-heading">Your profile is paused</p>
        <p className="text-[15px] text-text-2">
          You&apos;re hidden from search and won&apos;t get new enquiries. <Link href="/dashboard/settings">Turn it back on</Link>
        </p>
      </div>
    );
  }
  if (account.status === "approved" && account.changes_status !== "none") {
    const changes = {
      draft: { title: "You have unsubmitted changes", text: "Students still see your last approved profile. Submit your changes for review when you're ready." },
      pending: { title: "Your changes are under review", text: "Students still see your last approved profile until our team approves the changes." },
      rejected: { title: "Your changes need another look", text: "Students still see your last approved profile." },
    }[account.changes_status];
    return (
      <div role="status" className={cn("flex flex-col gap-1 rounded-lg border p-4", account.changes_status === "rejected" ? "border-red-200 bg-red-50" : "border-brand/20 bg-brand-soft")}>
        <p className="font-semibold text-heading">{changes.title}</p>
        <p className="text-[15px] text-text-2">{changes.text}</p>
        {account.changes_status === "rejected" && account.changes_rejection_reason && (
          <p className="text-[15px] text-text-2">
            Reason from our team: &ldquo;{account.changes_rejection_reason}&rdquo;
          </p>
        )}
        {account.changes_status !== "pending" && (
          <Link href="/dashboard/profile" className="font-semibold">
            Review and submit changes
          </Link>
        )}
      </div>
    );
  }
  const c = COPY[account.status];
  if (!c) return null;
  return (
    <div role="status" className={cn("flex flex-col gap-1 rounded-lg border p-4", c.tone === "warn" ? "border-red-200 bg-red-50" : "border-brand/20 bg-brand-soft")}>
      <p className="font-semibold text-heading">{c.title}</p>
      <p className="text-[15px] text-text-2">{c.text}</p>
      {account.status === "rejected" && account.rejection_reason && (
        <p className="text-[15px] text-text-2">
          Reason from our team: &ldquo;{account.rejection_reason}&rdquo; <Link href="/dashboard/profile">Fix and resubmit</Link>
        </p>
      )}
      {account.status === "draft" && (
        <Link href="/account/register/subjects" className="font-semibold">
          Continue registration
        </Link>
      )}
    </div>
  );
}
