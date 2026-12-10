import { Building2 } from "lucide-react";
import Link from "next/link";
import { Fragment } from "react";
import { tutorCount } from "@/lib/utils/format";
import type { HomeCity } from "@/types/site";
import { IconTile } from "./icon-tile";
import { SectionHeading } from "./section-heading";

export function CityGrid({ cities }: { cities: HomeCity[] }) {
  if (cities.length === 0) return null;

  return (
    <section className="mx-auto w-full max-w-[1200px] px-4 pt-8 md:px-6 md:pt-14">
      <SectionHeading title="Find tutors in your city" more={{ label: "All locations", path: "/tutors" }} />
      <ul className="mt-4 grid gap-2.5 md:mt-6 md:grid-cols-3 md:gap-4">
        {cities.map((city) => (
          <li key={city.id} className="flex gap-3.5 rounded-lg border bg-card p-4">
            <IconTile>
              <Building2 className="size-[22px]" />
            </IconTile>
            <div className="flex min-w-0 flex-col gap-0.5">
              <h3 className="font-sans text-base font-semibold">
                {city.path ? (
                  <Link href={city.path} className="text-heading">
                    {city.name}
                  </Link>
                ) : (
                  city.name
                )}
              </h3>
              <span className="text-[13px] text-muted-foreground">{tutorCount(city.teacher_count)}</span>
              {city.localities.length > 0 && (
                <p className="text-sm">
                  {city.localities.map((locality, i) => (
                    <Fragment key={locality.id}>
                      {i > 0 && <span aria-hidden="true"> · </span>}
                      {locality.path ? (
                        <Link href={locality.path}>{locality.name}</Link>
                      ) : (
                        <span className="text-muted-foreground">{locality.name}</span>
                      )}
                    </Fragment>
                  ))}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
