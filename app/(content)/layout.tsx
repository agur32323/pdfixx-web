import { AdsenseScript } from "@/components/adsense-script";
import { ContentShell } from "@/components/content";

export default function ContentLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AdsenseScript />
      <ContentShell>{children}</ContentShell>
    </>
  );
}
