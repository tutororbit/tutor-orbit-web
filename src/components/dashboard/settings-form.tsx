"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { FormError, FormSuccess } from "@/components/enquiry/form-bits";
import { Button } from "@/components/ui/button";
import { Checkbox, Label, NativeSelect } from "@/components/ui/input";
import { saveSettings } from "@/lib/api/dashboard-actions";
import type { AccountSettings } from "@/types/account";

const EVENTS: { key: keyof AccountSettings["notifications"]; label: string }[] = [
  { key: "enquiry", label: "Enquiry sent to me" },
  { key: "matching_job", label: "New matching job" },
  { key: "approval", label: "Profile approved or rejected" },
  { key: "low_coins", label: "Low coin balance" },
  { key: "news", label: "Tips and news" },
];

export function SettingsForm({ initial }: { initial: AccountSettings }) {
  const router = useRouter();
  const [s, setS] = useState(initial);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [pending, startTransition] = useTransition();
  const patch = (p: Partial<AccountSettings>) => {
    setSaved(false);
    setS((x) => ({ ...x, ...p }));
  };

  const submit = () =>
    startTransition(async () => {
      setError(null);
      const res = await saveSettings(s);
      if (!res.ok) return setError(res.message);
      setSaved(true);
      router.refresh();
    });

  return (
    <form
      className="flex flex-col gap-7"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <section className="flex flex-col gap-3 rounded-lg border p-5">
        <h2 className="text-lg">Profile visibility</h2>
        <label className="flex items-start gap-2.5 text-[15px]">
          <Checkbox className="mt-0.5" checked={s.is_paused} onChange={(e) => patch({ is_paused: e.target.checked })} />
          <span>
            <strong className="text-heading">Pause my profile</strong>
            <span className="block text-text-2">Hide from search and stop new enquiries. Your profile and coins are kept.</span>
          </span>
        </label>
        {s.is_paused && (
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="pause-until">Pause until</Label>
              <NativeSelect id="pause-until" value={s.pause_until} onChange={(e) => patch({ pause_until: e.target.value as AccountSettings["pause_until"] })}>
                <option value="manual">I turn it back on</option>
                <option value="1w">1 week</option>
                <option value="2w">2 weeks</option>
                <option value="1m">1 month</option>
              </NativeSelect>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="pause-reason">Reason (optional, only we see it)</Label>
              <NativeSelect id="pause-reason" value={s.pause_reason ?? ""} onChange={(e) => patch({ pause_reason: (e.target.value || null) as AccountSettings["pause_reason"] })}>
                <option value="">Prefer not to say</option>
                <option value="fully_booked">Fully booked</option>
                <option value="on_leave">On leave</option>
                <option value="exams">Exams</option>
                <option value="other">Other</option>
              </NativeSelect>
            </div>
          </div>
        )}
        <p className="text-[13px] text-muted-foreground">While paused, your profile page shows &ldquo;Not taking new students&rdquo; and has no Contact button.</p>
      </section>

      <section className="rounded-lg border p-5">
        <h2 className="text-lg">Notifications</h2>
        <table className="mt-3 w-full text-left text-[15px]">
          <thead className="text-[13px] text-muted-foreground">
            <tr>
              <th scope="col" className="py-2">Event</th>
              <th scope="col" className="w-16 py-2 text-center">SMS</th>
              <th scope="col" className="w-16 py-2 text-center">Email</th>
            </tr>
          </thead>
          <tbody>
            {EVENTS.map((ev) => (
              <tr key={ev.key} className="border-t">
                <th scope="row" className="py-2.5 font-normal">{ev.label}</th>
                {(["sms", "email"] as const).map((ch) => (
                  <td key={ch} className="text-center">
                    <Checkbox
                      aria-label={`${ev.label} by ${ch === "sms" ? "SMS" : "email"}`}
                      checked={s.notifications[ev.key][ch]}
                      onChange={(e) => patch({ notifications: { ...s.notifications, [ev.key]: { ...s.notifications[ev.key], [ch]: e.target.checked } } })}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="flex flex-col gap-3 rounded-lg border p-5">
        <h2 className="text-lg">Job alerts</h2>
        <label className="flex items-start gap-2.5 text-[15px]">
          <Checkbox className="mt-0.5" checked={s.job_alerts} onChange={(e) => patch({ job_alerts: e.target.checked })} />
          <span>
            <strong className="text-heading">Send me matching tutor jobs</strong>
            <span className="block text-text-2">Same subjects, classes and areas as my profile</span>
          </span>
        </label>
        {s.job_alerts && (
          <div className="flex max-w-xs flex-col gap-1.5">
            <Label htmlFor="freq">How often</Label>
            <NativeSelect id="freq" value={s.job_alert_frequency} onChange={(e) => patch({ job_alert_frequency: e.target.value as AccountSettings["job_alert_frequency"] })}>
              <option value="instant">As they come</option>
              <option value="daily">Once a day</option>
              <option value="weekly">Once a week</option>
            </NativeSelect>
          </div>
        )}
      </section>

      <div className="flex flex-col gap-3">
        <FormError message={error} />
        <FormSuccess message={saved ? "Settings saved." : null} />
        <Button type="submit" className="self-start" disabled={pending}>
          {pending ? "Saving…" : "Save settings"}
        </Button>
      </div>
    </form>
  );
}
