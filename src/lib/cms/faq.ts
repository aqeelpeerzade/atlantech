/**
 * FAQ items as the admin stores them: flat texts, one item per question.
 *   answer     one paragraph per line
 *   listIntro  optional sentence before a bullet list
 *   listItems  optional bullet list, one bullet per line
 *   outro      optional sentence after the list
 */
export type CmsFaqItem = {
  question: string;
  answer: string;
  listIntro?: string;
  listItems?: string;
  outro?: string;
};

/** Lines of a text, empty lines left out. */
export function textLines(text?: string): string[] {
  return (text ?? "").split("\n").filter((line) => line.trim() !== "");
}

/** { q, a: paragraphs, list?: { intro, items }, outro? }: the shape of the services pages' FAQ components. */
export function faqWithList(item: CmsFaqItem) {
  const items = textLines(item.listItems);
  return {
    q: item.question,
    a: textLines(item.answer),
    ...(items.length || item.listIntro ? { list: { intro: item.listIntro ?? "", items } } : {}),
    ...(item.outro ? { outro: item.outro } : {}),
  };
}

/** { q, a }: one-paragraph answers. */
export function faqPlain(item: CmsFaqItem) {
  return { q: item.question, a: item.answer };
}
