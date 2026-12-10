import {
  Atom,
  BookOpen,
  FlaskConical,
  GraduationCap,
  Languages,
  Leaf,
  MessageCircle,
  Monitor,
  Sigma,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { tutorCount } from "@/lib/utils/format";
import type { HomeSubject } from "@/types/site";
import { IconTile } from "./icon-tile";
import { SectionHeading } from "./section-heading";

const icons: Record<string, LucideIcon> = {
  maths: Sigma,
  physics: Atom,
  chemistry: FlaskConical,
  biology: Leaf,
  english: BookOpen,
  "spoken-english": MessageCircle,
  hindi: Languages,
  "computer-science": Monitor,
};

const tileClass = "flex items-center gap-3.5 rounded-lg border bg-card p-4 text-foreground";

export function SubjectGrid({ subjects }: { subjects: HomeSubject[] }) {
  if (subjects.length === 0) return null;

  return (
    <section className="mx-auto w-full max-w-[1200px] px-4 pt-8 md:px-6 md:pt-14">
      <SectionHeading title="Browse tutors by subject" more={{ label: "All subjects", path: "/tutors" }} />
      <ul className="mt-4 grid grid-cols-2 gap-2.5 md:mt-6 md:grid-cols-4 md:gap-4">
        {subjects.map((subject) => {
          const Icon = icons[subject.slug] ?? GraduationCap;
          const body = (
            <>
              <IconTile>
                <Icon className="size-[22px]" />
              </IconTile>
              <span className="min-w-0">
                <strong className="block text-base">{subject.name}</strong>
                <span className="text-[13px] text-muted-foreground">{tutorCount(subject.teacher_count)}</span>
              </span>
            </>
          );
          return (
            <li key={subject.id}>
              {subject.path ? (
                <Link href={subject.path} className={`${tileClass} hover:border-brand hover:text-foreground hover:no-underline`}>
                  {body}
                </Link>
              ) : (
                <div className={tileClass}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
