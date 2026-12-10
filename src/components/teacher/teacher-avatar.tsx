import Image from "next/image";
import { initials } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";

/** Teacher photo, or initials on a tinted tile when there is no photo. */
export function TeacherAvatar({ name, photoUrl, size = 72, className }: { name: string; photoUrl: string | null; size?: number; className?: string }) {
  if (photoUrl) {
    return <Image src={photoUrl} alt={`Photo of ${name}`} width={size} height={size} className={cn("shrink-0 rounded-xl object-cover", className)} />;
  }
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size, fontSize: Math.round(size * 0.36) }}
      className={cn("grid shrink-0 place-items-center rounded-xl bg-brand-soft font-heading font-bold text-brand", className)}
    >
      {initials(name)}
    </span>
  );
}
