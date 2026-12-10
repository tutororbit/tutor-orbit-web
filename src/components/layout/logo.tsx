import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils/cn";

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-2.5 text-heading hover:text-heading hover:no-underline", className)}
    >
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="6" className="fill-brand" />
        <ellipse
          cx="16"
          cy="16"
          rx="14"
          ry="6"
          fill="none"
          strokeWidth="2"
          transform="rotate(-25 16 16)"
          className="stroke-brand"
        />
        <circle cx="28" cy="10" r="2.6" className="fill-highlight" />
      </svg>
      <span className="font-heading text-xl font-bold">{siteConfig.name}</span>
    </Link>
  );
}
