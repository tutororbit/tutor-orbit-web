import { LockKeyhole, MapPin, ShieldCheck } from "lucide-react";
import { IconTile } from "./icon-tile";

const points = [
  {
    icon: ShieldCheck,
    title: "Profiles checked by our team",
    text: "Every teacher is reviewed before they appear in search.",
  },
  {
    icon: LockKeyhole,
    title: "Your number stays private",
    text: "Only teachers who match your request see it, never more than 5.",
  },
  {
    icon: MapPin,
    title: "Search down to your area",
    text: "Filter by city and locality for home tuition close by.",
  },
];

export function TrustPoints() {
  return (
    <section className="mx-auto w-full max-w-[1200px] px-4 pt-6 md:px-6 md:pt-14 md:pb-2">
      <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
        {points.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex items-center gap-3 md:items-start md:gap-3.5">
            <IconTile>
              <Icon className="size-[22px]" />
            </IconTile>
            <div>
              <h2 className="mb-1 font-sans text-[15px] font-semibold md:font-heading md:text-[17px]">{title}</h2>
              <p className="text-sm leading-normal text-muted-foreground md:text-[15px]">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
