import { SiteShell } from "@/components/shell";

/** Screens with the user's own files or settings and no publisher content, so no ad code. */
export default function UtilityLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
