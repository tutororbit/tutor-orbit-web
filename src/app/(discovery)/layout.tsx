import { SiteShell } from "@/components/layout/site-shell";

export default function DiscoveryLayout({ children }: LayoutProps<"/">) {
  return <SiteShell>{children}</SiteShell>;
}
