import Link from "next/link";

type SectionHeadingProps = {
  title: string;
  more?: { label: string; path: string };
};

export function SectionHeading({ title, more }: SectionHeadingProps) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-4">
      <h2 className="text-[22px] md:text-[30px]">{title}</h2>
      {more && (
        <Link href={more.path} className="font-semibold">
          {more.label}
        </Link>
      )}
    </div>
  );
}
