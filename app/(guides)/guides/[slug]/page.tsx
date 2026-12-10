import { ArrowRight, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AdSlot } from "@/components/ad-slot";
import { Bilingual } from "@/components/content";
import { GuideBody } from "@/components/guide-body";
import { IconTile } from "@/components/ui";
import { type Guide, guideBySlug, GUIDES, readingMinutes } from "@/lib/content/guides";
import { type Lang, serverT } from "@/lib/i18n/strings";
import { SITE_URL } from "@/lib/site";
import { categoryColor, toolById, toolHref } from "@/lib/tools";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = guideBySlug((await params).slug);
  if (!g) return {};
  return {
    title: g.tr.title,
    description: g.tr.description,
    alternates: { canonical: `/guides/${g.slug}` },
    openGraph: { type: "article", title: g.tr.title, description: g.tr.description, modifiedTime: g.updated },
  };
}

function GuideView({ guide, lang }: { guide: Guide; lang: Lang }) {
  const t = serverT(lang);
  const text = guide[lang];
  const tool = guide.tool ? toolById(guide.tool) : undefined;
  const date = new Date(guide.updated).toLocaleDateString(lang === "tr" ? "tr-TR" : "en-US", { day: "numeric", month: "long", year: "numeric" });
  const more = GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 4);
  const Icon = tool?.icon;

  return (
    <div className="mx-auto max-w-3xl px-4 pt-10 md:pt-16">
      <nav className="mb-6 flex items-center gap-1.5 text-[13px] text-fg-3">
        <Link href="/guides" className="hover:text-fg">
          {t("webGuidesTitle")}
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="truncate">{text.title}</span>
      </nav>

      <article className="prose-page">
        <h1>{text.title}</h1>
        <p className="!mt-3 text-[14px] !text-fg-3">
          {t("webGuideMinutes", { count: readingMinutes(text.body) })} · {t("webGuideUpdated", { date })}
        </p>
        <p className="!mt-6 text-[18px] !leading-relaxed">{text.description}</p>
        <GuideBody source={text.body} />
      </article>

      {tool && Icon && (
        <Link href={toolHref(tool)} className="press lift mt-12 flex items-center gap-4 rounded-[24px] border border-line bg-surface p-5 md:p-6">
          <IconTile color={categoryColor(tool.category)} size={52}>
            <Icon className="size-6" />
          </IconTile>
          <span className="min-w-0 flex-1">
            <span className="block text-[17px] font-bold">{t(tool.title)}</span>
            <span className="block text-[14px] text-fg-2">{t(tool.sub)}</span>
          </span>
          <span className="hidden items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-[14px] font-semibold text-white sm:flex">
            {t("webGuideTry")} <ArrowRight className="size-4" />
          </span>
          <ArrowRight className="size-5 text-fg-3 sm:hidden" />
        </Link>
      )}

      <AdSlot className="mt-12" />

      <section className="mt-14">
        <h2 className="mb-5 text-[20px] font-bold tracking-[-0.02em]">{t("webGuideMore")}</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {more.map((g) => (
            <Link key={g.slug} href={`/guides/${g.slug}`} className="press lift rounded-[20px] border border-line bg-surface p-5">
              <span className="block text-[15px] leading-snug font-bold">{g[lang].title}</span>
              <span className="mt-2 block text-[13px] text-fg-3">{t("webGuideMinutes", { count: readingMinutes(g[lang].body) })}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default async function GuidePage({ params }: Props) {
  const guide = guideBySlug((await params).slug);
  if (!guide) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.tr.title,
    description: guide.tr.description,
    inLanguage: "tr",
    dateModified: guide.updated,
    datePublished: guide.updated,
    mainEntityOfPage: `${SITE_URL}/guides/${guide.slug}`,
    author: { "@type": "Organization", name: "PDFixx", url: SITE_URL },
    publisher: { "@type": "Organization", name: "PDFixx", logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` } },
  };
  return (
    <>
      <Bilingual tr={<GuideView guide={guide} lang="tr" />} en={<GuideView guide={guide} lang="en" />} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
