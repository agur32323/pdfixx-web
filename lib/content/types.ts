/** The written part of a tool page: what it does, how to use it, questions people ask. */
export type ToolArticle = {
  /** Two or three paragraphs about what the tool does and how it works. */
  intro: string[];
  /** Step-by-step instructions that match the tool's screen. */
  steps: string[];
  /** Everyday situations the tool is good for. */
  uses: string[];
  tips: string[];
  faq: [question: string, answer: string][];
};

export type ToolArticles = Record<string, ToolArticle>;
