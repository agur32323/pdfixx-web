import { moreGuidesEn } from "./guides-more.en";
import { moreGuidesTr } from "./guides-more.tr";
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
  { slug: "how-to-convert-pdf-to-excel", tool: "pdf_excel", updated: "2026-12-24" },
  { slug: "how-to-add-watermark-to-pdf", tool: "watermark", updated: "2026-12-24" },
  { slug: "how-to-convert-photos-to-pdf", tool: "imagepdf", updated: "2026-12-24" },
  { slug: "how-to-remove-password-from-pdf", tool: "unlock", updated: "2026-12-24" },
  { slug: "how-to-add-page-numbers-to-pdf", tool: "page_numbers", updated: "2026-12-24" },
  { slug: "dwg-vs-dxf-difference", tool: "dxf_pdf", updated: "2026-12-24" },
  { slug: "how-to-convert-pdf-to-jpg", tool: "pdf_image", updated: "2026-12-24" },
  { slug: "how-to-rotate-and-reorder-pdf-pages", tool: "organize", updated: "2026-12-24" },
  { slug: "how-to-annotate-pdf", tool: "annotate", updated: "2026-12-24" },
  { slug: "how-to-convert-excel-to-pdf", tool: "excel_pdf", updated: "2026-12-24" },
  { slug: "how-to-repair-corrupted-pdf", tool: "repair", updated: "2026-12-24" },
  { slug: "how-to-convert-powerpoint-to-pdf", tool: "ppt_pdf", updated: "2026-12-24" },
];

const TR = { ...guidesTr, ...moreGuidesTr };
const EN = { ...guidesEn, ...moreGuidesEn };

export const GUIDES: Guide[] = META.map((m) => ({ ...m, tr: TR[m.slug], en: EN[m.slug] }));

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);

export const readingMinutes = (body: string) => Math.max(2, Math.round(body.split(/\s+/).length / 200));
