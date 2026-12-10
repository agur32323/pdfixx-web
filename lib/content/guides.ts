import { guidesEn } from "./guides.en";
import { guidesTr } from "./guides.tr";

export type GuideText = {
  title: string;
  /** One or two sentences for the guide list and the meta description. */
  description: string;
  /**
   * Article body in a small Markdown subset: `## ` and `### ` headings,
   * paragraphs, `- ` and `1. ` lists, **bold** and [links](/path).
   */
  body: string;
};

export type Guide = {
  slug: string;
  /** The tool the guide is about, for the call to action. */
  tool?: string;
  /** ISO date of the last meaningful edit. */
  updated: string;
  tr: GuideText;
  en: GuideText;
};

const META: Omit<Guide, "tr" | "en">[] = [
  { slug: "how-to-compress-pdf", tool: "compress", updated: "2026-12-10" },
  { slug: "how-to-merge-pdf", tool: "merge", updated: "2026-12-10" },
  { slug: "how-to-sign-pdf", tool: "sign", updated: "2026-12-10" },
  { slug: "how-to-convert-pdf-to-word", tool: "pdf_word", updated: "2026-12-10" },
  { slug: "how-to-scan-documents-with-phone", tool: "scan", updated: "2026-12-10" },
  { slug: "how-to-convert-dwg-to-pdf", tool: "dwg_pdf", updated: "2026-12-10" },
  { slug: "how-to-reduce-photo-size", tool: "image_compress", updated: "2026-12-10" },
  { slug: "how-to-make-scanned-pdf-searchable", tool: "ocr", updated: "2026-12-10" },
  { slug: "how-to-password-protect-pdf", tool: "protect", updated: "2026-12-10" },
  { slug: "how-to-summarize-pdf-with-ai", tool: "ai", updated: "2026-12-10" },
  { slug: "how-to-split-pdf", tool: "split", updated: "2026-12-10" },
  { slug: "how-to-convert-word-to-pdf", tool: "word_pdf", updated: "2026-12-10" },
  { slug: "are-online-pdf-tools-safe", updated: "2026-12-10" },
];

export const GUIDES: Guide[] = META.map((m) => ({ ...m, tr: guidesTr[m.slug], en: guidesEn[m.slug] }));

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);

export const readingMinutes = (body: string) => Math.max(2, Math.round(body.split(/\s+/).length / 200));
