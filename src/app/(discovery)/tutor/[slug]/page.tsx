import type { Metadata } from "next";
import { BadgeCheck, Clock, Languages, MapPin, MonitorSmartphone } from "lucide-react";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import type { ReactNode } from "react";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Container } from "@/components/layout/container";
import { JsonLd } from "@/components/seo/json-ld";
import { ShareProfileButton } from "@/components/teacher/share-profile-button";
import { SimilarTutors } from "@/components/teacher/similar-tutors";
import { TeacherAvatar } from "@/components/teacher/teacher-avatar";
import { VerifiedBadge } from "@/components/teacher/verified-badge";
import { Tag } from "@/components/ui/badge";
import { getTaxonomy } from "@/lib/api/taxonomy";
import { getProfileLinks, getSimilarTeachers, getTeacherBySlug, getTeachersForSitemap } from "@/lib/api/teachers";
import { buildMetadata } from "@/lib/seo/build-metadata";
import { canonical } from "@/lib/seo/canonical";
import { isProfileIndexable } from "@/lib/seo/is-indexable";
import { profilePageJsonLd } from "@/lib/seo/jsonld";
import { siteConfig } from "@/lib/site-config";
import { feeUnitLabel, formatMonth, inr, modeLabel, modeShort } from "@/lib/utils/format";
import { profilePath } from "@/lib/utils/paths";
import type { TeacherProfile } from "@/types/teacher";

/** Prebuild indexable profiles; everything else renders on first request. */
export async function generateStaticParams() {
  const all = await getTeachersForSitemap();
  const top = all.filter(isProfileIndexable);
  return (top.length ? top : all.slice(0, 1)).map((t) => ({ slug: t.slug }));
}

function describe(t: TeacherProfile) {
  const subjects = [...t.subjects, ...t.specializations].map((s) => s.name);
  const where = t.localities[0] ? `${t.localities[0].name}, ${t.city.name}` : t.city.name;
  return { subjects, where };
}

export async function generateMetadata({ params }: PageProps<"/tutor/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const t = await getTeacherBySlug(slug);
  if (!t) return { title: "Tutor not found", robots: { index: false, follow: true } };
  const { subjects, where } = describe(t);
  const title = `${t.name}, ${subjects.slice(0, 2).join(" and ")} tutor in ${where}`;
  const description = [
    `${t.name} teaches ${subjects.join(", ")}`,
    t.levels.length ? `for ${t.levels.map((l) => l.name).join(", ")}` : null,
    `in ${where}`,
    t.experience_years != null ? `with ${t.experience_years} years of experience` : null,
  ]
    .filter(Boolean)
    .join(" ")
    .concat(". Send an enquiry on Tutor Orbit; their number is never shown publicly.");
  return buildMetadata({ title, description, path: profilePath(t.slug), indexable: isProfileIndexable(t), ogImage: t.photo_url ?? undefined });
}

export default async function TutorProfilePage({ params }: PageProps<"/tutor/[slug]">) {
  const { slug } = await params;
  const t = await getTeacherBySlug(slug);
  if (!t) notFound();
  if (t.slug !== slug) permanentRedirect(profilePath(t.slug));

  const [similar, links, taxonomy] = await Promise.all([getSimilarTeachers(t.id), getProfileLinks(t), getTaxonomy()]);
  const indexable = isProfileIndexable(t);
  const { where } = describe(t);
  const first = t.name.split(" ")[0];
  const bioParas = t.bio.split(/\n{2,}/).filter(Boolean);

  return (
    <>
      {indexable && <JsonLd data={profilePageJsonLd(t)} />}
      <section className="border-b bg-surface">
        <Container className="flex flex-col gap-5 py-6 md:py-10">
          <Breadcrumbs items={links.breadcrumbs} />
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <TeacherAvatar name={t.name} photoUrl={t.photo_url} size={112} />
            <div className="flex min-w-0 flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-[30px] leading-tight md:text-[40px]">{t.name}</h1>
                {t.is_verified && <VerifiedBadge />}
              </div>
              {t.headline && <p className="text-lg text-text-2">{t.headline}</p>}
              <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-[15px] text-text-2">
                <Fact icon={<MapPin className="size-4" />}>{where}</Fact>
                {t.experience_years != null && <Fact icon={<BadgeCheck className="size-4" />}>{t.experience_years} years experience</Fact>}
                <Fact icon={<MonitorSmartphone className="size-4" />}>{t.modes.map((m) => modeLabel[m]).join(" · ")}</Fact>
                {t.languages.length > 0 && <Fact icon={<Languages className="size-4" />}>{t.languages.map((l) => l.name).join(", ")}</Fact>}
              </ul>
            </div>
          </div>
          {t.is_paused && (
            <p role="status" className="rounded-md border border-highlight bg-highlight/15 px-4 py-3 text-[15px] font-medium text-heading">
              {first} is not taking new students right now. You can still post your requirement and we&apos;ll send it to similar tutors.
            </p>
          )}
        </Container>
      </section>

      <Container className="grid gap-8 py-8 pb-28 lg:grid-cols-[1fr_340px] lg:pb-12">
        <div className="flex min-w-0 flex-col gap-9">
          <Section id="about" title="About">
            <div className="flex max-w-prose flex-col gap-3 text-[16px] leading-relaxed text-text-2">
              {bioParas.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Section>

          <Section id="subjects" title="Subjects and classes">
            <div className="overflow-x-auto rounded-lg border">
              <table className="w-full text-left text-[15px]">
                <thead className="bg-surface text-[13px] text-muted-foreground">
                  <tr>
                    <th scope="col" className="px-4 py-2.5 font-semibold">Subject</th>
                    <th scope="col" className="px-4 py-2.5 font-semibold">Classes · Board</th>
                  </tr>
                </thead>
                <tbody>
                  {t.subject_rows.map((r) => (
                    <tr key={r.subject.id} className="border-t">
                      <th scope="row" className="px-4 py-3 font-semibold text-heading">{r.subject.name}</th>
                      <td className="px-4 py-3 text-text-2">
                        {r.levels.map((l) => l.name).join(", ")}
                        {r.boards.length > 0 && ` · ${r.boards.map((b) => b.name).join(", ")}`}
                      </td>
                    </tr>
                  ))}
                  {t.specializations.map((s) => (
                    <tr key={`spec-${s.id}`} className="border-t">
                      <th scope="row" className="px-4 py-3 font-semibold text-heading">{s.name}</th>
                      <td className="px-4 py-3 text-text-2">Specialisation</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section id="areas" title="Areas served">
            <ul className="flex flex-wrap gap-2">
              {t.localities.map((l) => (
                <li key={l.id}>
                  <Tag>{l.name}</Tag>
                </li>
              ))}
              {t.teaches_online_anywhere && (
                <li>
                  <Tag>Online: anywhere</Tag>
                </li>
              )}
            </ul>
          </Section>

          {t.qualifications.length > 0 && (
            <Section id="qualifications" title="Qualifications">
              <ul className="flex flex-col gap-1.5 text-[15px] text-text-2">
                {t.qualifications.map((q, i) => (
                  <li key={i}>
                    <strong className="text-heading">{q.degree}</strong>
                    {q.institution && `, ${q.institution}`}
                    {q.year && ` (${q.year})`}
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {t.availability.length > 0 && (
            <Section id="availability" title="Availability">
              <ul className="flex flex-col gap-1.5 text-[15px] text-text-2">
                {t.availability.map((a) => (
                  <li key={a} className="flex items-center gap-2">
                    <Clock className="size-4 text-muted-foreground" aria-hidden="true" />
                    {a}
                  </li>
                ))}
              </ul>
            </Section>
          )}

          <Section id="fees" title="Fees">
            <ul className="divide-y rounded-lg border">
              {t.fees.map((f) => (
                <li key={f.label} className="flex flex-wrap items-baseline justify-between gap-2 px-4 py-3 text-[15px]">
                  <span className="text-text-2">{f.label}</span>
                  <span className="font-semibold text-heading">
                    {inr(f.amount, "[FEE]")} <span className="font-normal text-muted-foreground">{feeUnitLabel[f.unit]}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-sm text-muted-foreground">Fees are set by the teacher. Confirm the final amount with them before classes start.</p>
          </Section>

          <SimilarTutors teachers={similar} />
        </div>

        <aside className="flex flex-col gap-5" aria-label={`Contact ${first}`}>
          <div className="hidden flex-col gap-3 rounded-lg border bg-card p-5 shadow-card lg:flex">
            <p className="text-sm text-muted-foreground">Fees from</p>
            <p className="font-heading text-2xl font-bold text-heading">
              {inr(t.fee_from, "[FEE]")}
              {t.fee_unit && <span className="ml-1 font-sans text-sm font-normal text-muted-foreground">{feeUnitLabel[t.fee_unit]}</span>}
            </p>
            <EnquiryButton teacher={t} boards={taxonomy.boards} label={`Contact ${first}`} size="lg" />
            <p className="text-[13px] leading-normal text-muted-foreground">
              Tell us what you need and verify your mobile. We check it, then send it to {first} and up to 4 other teachers who match your request. Their number is not
              shown on the site.
            </p>
          </div>

          <div className="rounded-lg border bg-card p-5">
            <h2 className="text-lg">Quick facts</h2>
            <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-[15px]">
              {t.experience_years != null && <QuickFact label="Experience">{t.experience_years} years</QuickFact>}
              <QuickFact label="Classes">{t.levels.map((l) => l.name).join(", ")}</QuickFact>
              {t.boards.length > 0 && <QuickFact label="Boards">{t.boards.map((b) => b.name).join(", ")}</QuickFact>}
              <QuickFact label="Modes">{t.modes.map((m) => modeShort[m]).join(", ")}</QuickFact>
              {t.languages.length > 0 && <QuickFact label="Languages">{t.languages.map((l) => l.name).join(", ")}</QuickFact>}
              <QuickFact label="On Tutor Orbit since">{formatMonth(t.created_at)}</QuickFact>
            </dl>
          </div>

          {links.find_more.length > 0 && (
            <nav aria-labelledby="more-title" className="rounded-lg border bg-card p-5">
              <h2 id="more-title" className="text-lg">
                Find more tutors
              </h2>
              <ul className="mt-3 flex flex-col gap-2 text-[15px]">
                {links.find_more.map((l) => (
                  <li key={l.path}>
                    <Link href={l.path!}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="flex flex-wrap gap-2">
            <ShareProfileButton url={canonical(profilePath(t.slug))} title={`${t.name} on ${siteConfig.name}`} />
            <Link href={`/contact?topic=report&tutor=${t.id}`} rel="nofollow" className="inline-flex min-h-9 items-center px-2 text-sm font-semibold">
              Report this profile
            </Link>
          </div>
        </aside>
      </Container>

      {/* Sticky contact bar on mobile */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t bg-background px-4 py-3 shadow-card lg:hidden">
        <div>
          <p className="text-[12px] text-muted-foreground">Fees from</p>
          <p className="font-heading font-bold text-heading">
            {inr(t.fee_from, "[FEE]")}
            {t.fee_unit && <span className="ml-1 font-sans text-[12px] font-normal text-muted-foreground">{feeUnitLabel[t.fee_unit]}</span>}
          </p>
        </div>
        <EnquiryButton teacher={t} boards={taxonomy.boards} label={`Contact ${first}`} className="flex-1" />
      </div>
    </>
  );
}

function Fact({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className="flex items-center gap-1.5">
      <span aria-hidden="true" className="text-muted-foreground">
        {icon}
      </span>
      {children}
    </li>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="mb-3 text-[22px]">
        {title}
      </h2>
      {children}
    </section>
  );
}

function QuickFact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <>
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-medium text-heading">{children}</dd>
    </>
  );
}
