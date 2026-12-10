import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Bilingual } from "@/components/content";
import { IconTile } from "@/components/ui";
import { GUIDES, readingMinutes } from "@/lib/content/guides";
import { type Lang, serverT } from "@/lib/i18n/strings";
import { categoryColor, toolById } from "@/lib/tools";

export const metadata: Metadata = {
  title: "PDF rehberleri · PDF guides",
  description: "PDF birleştirme, sıkıştırma, imzalama, OCR, DWG dönüştürme ve fotoğraf küçültme için adım adım, uygulanabilir rehberler.",
  alternates: { canonical: "/guides" },
};

function GuideList({ lang }: { lang: Lang }) {
  const t = serverT(lang);
  return (
    <div className="mx-auto max-w-5xl px-4 pt-12 md:pt-20">
      <header className="mx-auto max-w-2xl text-center">
        <h1 className="font-display text-[36px] leading-[1.08] font-extrabold tracking-[-0.035em] md:text-[52px]">{t("webGuidesTitle")}</h1>
        <p className="mt-4 text-[17px] leading-relaxed text-fg-2">{t("webGuidesIntro")}</p>
      </header>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {GUIDES.map((g) => {
          const tool = g.tool ? toolById(g.tool) : undefined;
          const Icon = tool?.icon;
          return (
            <Link key={g.slug} href={`/guides/${g.slug}`} className="press lift group flex flex-col rounded-[24px] border border-line bg-surface p-6">
              {tool && Icon && (
                <IconTile color={categoryColor(tool.category)} size={40}>
                  <Icon className="size-5" />
                </IconTile>
              )}
              <h2 className="mt-4 text-[18px] leading-snug font-bold tracking-[-0.01em]">{g[lang].title}</h2>
              <p className="mt-2 flex-1 text-[14px] leading-relaxed text-fg-2">{g[lang].description}</p>
              <span className="mt-4 flex items-center justify-between text-[13px] text-fg-3">
                {t("webGuideMinutes", { count: readingMinutes(g[lang].body) })}
                <span className="flex items-center gap-1 font-semibold text-brand">
                  {t("webGuideRead")} <ArrowRight className="size-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5" />
                </span>
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default function GuidesPage() {
  return <Bilingual tr={<GuideList lang="tr" />} en={<GuideList lang="en" />} />;
}
