import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { ToolArticle } from "@/components/tool-article";
import { ToolScreen } from "@/components/tool-screen";
import { GUIDES } from "@/lib/content/guides";
import { toolArticlesEn } from "@/lib/content/tool-articles.en";
import { toolArticlesTr } from "@/lib/content/tool-articles.tr";
import { serverT } from "@/lib/i18n/strings";
import { SITE_URL } from "@/lib/site";
import { toolBySlug, TOOLS } from "@/lib/tools";

export const dynamicParams = false;

export function generateStaticParams() {
  return TOOLS.map((t) => ({ tool: t.slug }));
}

type Props = { params: Promise<{ tool: string }> };

const clip = (s: string) => (s.length > 158 ? `${s.slice(0, s.lastIndexOf(" ", 155))}…` : s);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tool = toolBySlug((await params).tool);
  if (!tool) return {};
  const tr = serverT("tr");
  return {
    title: `${tr(tool.title)} — ${tr(tool.sub)}`,
    description: clip(toolArticlesTr[tool.id].intro[0]),
    alternates: { canonical: `/${tool.slug}` },
    openGraph: { title: `${tr(tool.title)} · PDFixx`, description: tr(tool.sub) },
  };
}

export default async function ToolPage({ params }: Props) {
  const tool = toolBySlug((await params).tool);
  if (!tool) notFound();
  const tr = toolArticlesTr[tool.id];
  const en = toolArticlesEn[tool.id];
  const g = GUIDES.find((x) => x.tool === tool.id);
  const guide = g && { slug: g.slug, tr: g.tr.title, en: g.en.title };
  const t = serverT("tr");
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: `${t(tool.title)} · PDFixx`,
      url: `${SITE_URL}/${tool.slug}`,
      description: tr.intro[0],
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      offers: { "@type": "Offer", price: "0", priceCurrency: "TRY" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: tr.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ];
  return (
    <>
      <Suspense>
        <ToolScreen id={tool.id as Parameters<typeof ToolScreen>[0]["id"]} />
      </Suspense>
      <ToolArticle id={tool.id} tr={tr} en={en} guide={guide} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
