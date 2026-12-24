"use client";

import { ArrowRight, BookOpen, Check, ChevronDown, Cloud, Lightbulb, ShieldCheck } from "lucide-react";
import Link from "next/link";

import type { ToolArticle as Article } from "@/lib/content/types";
import { useT } from "@/lib/i18n";
import { categoryColor, toolById, toolHref, TOOLS } from "@/lib/tools";

import { IconTile } from "./ui";

/**
 * The written part under every tool: what it does, steps, uses, tips, FAQ and
 * related tools. It's rendered on the server too, so search engines and ad
 * reviewers see real content rather than an empty app shell.
 */
export function ToolArticle({
  id,
  tr,
  en,
  guide,
}: {
  id: string;
  tr: Article;
  en: Article;
  /** The guide about this tool, if there is one. */
  guide?: { slug: string; tr: string; en: string };
}) {
  const t = useT();
  const tool = toolById(id)!;
  const a = t.lang === "tr" ? tr : en;
  const name = t(tool.title);
  const related = [
    ...TOOLS.filter((x) => x.category === tool.category && x.id !== tool.id),
    ...TOOLS.filter((x) => ["merge", "compress", "ai", "pdf_word", "sign"].includes(x.id) && x.category !== tool.category && x.id !== tool.id),
  ].slice(0, 6);

  return (
    <div className="mx-auto mt-16 grid max-w-6xl gap-16 px-4 md:px-8">
      <article className="mx-auto grid w-full max-w-3xl gap-14">
        <section>
          <h2 className="font-display text-[26px] font-extrabold tracking-[-0.03em] md:text-[32px]">{t("webArticleAbout", { tool: name })}</h2>
          <div className="mt-4 grid gap-4 text-[16px] leading-[1.75] text-fg-2">
            {a.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mt-5 flex items-start gap-2 rounded-2xl bg-surface-alt px-4 py-3 text-[14px] text-fg-2">
            {tool.cloud ? <Cloud className="mt-0.5 size-4 shrink-0 text-[color:var(--from-pdf)]" /> : <ShieldCheck className="mt-0.5 size-4 shrink-0 text-success" />}
            {tool.cloud ? t("cloudNote") : t("offlineNote")}
          </p>
        </section>

        <section>
          <h2 className="font-display text-[26px] font-extrabold tracking-[-0.03em] md:text-[32px]">{t("webHowTo", { tool: name })}</h2>
          <ol className="mt-6 grid gap-3">
            {a.steps.map((step, i) => (
              <li key={step} className="flex items-start gap-4 rounded-[20px] border border-line bg-surface p-5">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[color-mix(in_srgb,var(--brand)_12%,transparent)] text-[14px] font-bold text-brand">{i + 1}</span>
                <span className="pt-1 text-[15px] leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <div className="grid gap-10 md:grid-cols-2">
          <section>
            <h2 className="text-[20px] font-bold tracking-[-0.02em]">{t("webArticleUses")}</h2>
            <ul className="mt-4 grid gap-3">
              {a.uses.map((u) => (
                <li key={u} className="flex items-start gap-3 text-[15px] leading-relaxed text-fg-2">
                  <Check className="mt-1 size-4 shrink-0 text-success" strokeWidth={2.5} />
                  {u}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-[20px] font-bold tracking-[-0.02em]">{t("webArticleTips")}</h2>
            <ul className="mt-4 grid gap-3">
              {a.tips.map((tip) => (
                <li key={tip} className="flex items-start gap-3 text-[15px] leading-relaxed text-fg-2">
                  <Lightbulb className="mt-1 size-4 shrink-0 text-[color:var(--optimize)]" />
                  {tip}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section>
          <h2 className="font-display text-[26px] font-extrabold tracking-[-0.03em] md:text-[32px]">{t("webArticleFaq")}</h2>
          <div className="mt-6 divide-y divide-line rounded-[24px] border border-line bg-surface">
            {a.faq.map(([q, ans]) => (
              <details key={q} className="group px-6 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center gap-4 py-5 text-[16px] font-semibold">
                  <span className="flex-1">{q}</span>
                  <ChevronDown className="size-5 shrink-0 text-fg-3 transition-transform duration-200 ease-[var(--ease-out)] group-open:rotate-180" />
                </summary>
                <p className="-mt-1 pb-5 text-[15px] leading-relaxed text-fg-2">{ans}</p>
              </details>
            ))}
          </div>
        </section>

        {guide && (
          <Link href={`/guides/${guide.slug}`} className="press lift flex items-center gap-4 rounded-[22px] border border-line bg-surface p-5">
            <IconTile color="var(--brand)" size={44}>
              <BookOpen className="size-5" />
            </IconTile>
            <span className="min-w-0 flex-1">
              <span className="block text-[12px] font-semibold tracking-wide text-fg-3 uppercase">{t("webGuideRelated")}</span>
              <span className="mt-0.5 block text-[16px] leading-snug font-bold">{t.lang === "tr" ? guide.tr : guide.en}</span>
            </span>
            <ArrowRight className="size-5 shrink-0 text-fg-3" />
          </Link>
        )}
      </article>

      <section>
        <h2 className="mb-6 text-[20px] font-bold tracking-[-0.02em]">{t("webRelated")}</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((x) => {
            const Icon = x.icon;
            return (
              <Link key={x.id} href={toolHref(x)} className="press lift flex items-center gap-4 rounded-[20px] border border-line bg-surface p-4">
                <IconTile color={categoryColor(x.category)} size={40}>
                  <Icon className="size-5" />
                </IconTile>
                <span className="min-w-0">
                  <span className="block text-[15px] font-bold">{t(x.title)}</span>
                  <span className="block truncate text-[13px] text-fg-2">{t(x.sub)}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
