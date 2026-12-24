import { ADSENSE_CLIENT } from "@/lib/site";

/**
 * The AdSense loader. It's rendered only by the layouts of pages with real
 * content (home, tools, guides, about pages), never on the viewer, My Files or
 * Settings, so ads can't land on screens without publisher content. React
 * hoists it into <head> and loads it once.
 */
export function AdsenseScript() {
  return <script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`} crossOrigin="anonymous" />;
}
