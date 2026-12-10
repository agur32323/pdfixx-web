import { HomeScreen } from "@/components/home";
import { GUIDES } from "@/lib/content/guides";

export default function Home() {
  // Titles only: the guide bodies stay out of the home page bundle.
  const guides = GUIDES.slice(0, 6).map((g) => ({
    slug: g.slug,
    tool: g.tool,
    tr: { title: g.tr.title, description: g.tr.description },
    en: { title: g.en.title, description: g.en.description },
  }));
  return <HomeScreen guides={guides} />;
}
