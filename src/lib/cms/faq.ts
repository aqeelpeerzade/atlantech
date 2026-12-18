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

/**
 * True for a text that shows nothing: empty, spaces, or only a zero-width space (U+200B). The admin gives an
 * emptied field its default text back, so a zero-width space is how a field is left out on purpose.
 */
export function isBlank(text?: string): boolean {
  return (text ?? "").replace(/\u200B/g, "").trim() === "";
}

/** Lines of a text, blank lines left out. */
export function textLines(text?: string): string[] {
  return (text ?? "").split("\n").filter((line) => !isBlank(line));
}

/** { q, a: paragraphs, list?: { intro, items }, outro? }: the shape of the services pages' FAQ components. */
export function faqWithList(item: CmsFaqItem) {
  const items = textLines(item.listItems);
  const intro = isBlank(item.listIntro) ? "" : (item.listIntro ?? "");
  return {
    q: item.question,
    a: textLines(item.answer),
    ...(items.length || intro ? { list: { intro, items } } : {}),
    ...(!isBlank(item.outro) ? { outro: item.outro } : {}),
  };
}

/** { q, a }: one-paragraph answers. */
export function faqPlain(item: CmsFaqItem) {
  return { q: item.question, a: item.answer };
}
