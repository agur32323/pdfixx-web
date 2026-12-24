import { AdsenseScript } from "@/components/adsense-script";
import { SiteShell } from "@/components/shell";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AdsenseScript />
      <SiteShell>{children}</SiteShell>
    </>
  );
}
