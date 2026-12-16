/**
 * shape(template, value): `value` forced into the shape of `template`, the same rule the admin backend
 * uses (atlantech-admin/backend/utils/content.js):
 *   - unknown keys are dropped, missing keys get the template's value
 *   - lists keep the template's length (the page layout has a fixed number of cards)
 *   - a text that is missing, empty or not a text keeps the template's text
 * So whatever the backend sends, a page always gets every text it renders.
 */
export type CmsValue = string | number | CmsObject | CmsValue[];
export interface CmsObject {
  [key: string]: CmsValue;
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === "object" && !Array.isArray(value);

export function shape<T extends CmsValue>(template: T, value: unknown): T {
  if (Array.isArray(template)) {
    const list = Array.isArray(value) ? value : [];
    return template.map((item, i) => shape(item, list[i])) as T;
  }
  if (isObject(template)) {
    const source = isObject(value) ? value : {};
    return Object.fromEntries(Object.keys(template).map((key) => [key, shape(template[key] as CmsValue, source[key])])) as T;
  }
  if (typeof template === "number") {
    const number = typeof value === "string" && value.trim() !== "" ? Number(value) : value;
    return (typeof number === "number" && Number.isFinite(number) ? number : template) as T;
  }
  // An emptied field shows the website's own text again (as "Use default" in the admin).
  return (typeof value === "string" && value.trim() !== "" ? value : template) as T;
}

/** "hero.items.0.title" → the value at that path, or undefined. */
export function lookup(content: CmsValue | undefined, path: string): CmsValue | undefined {
  let node: CmsValue | undefined = content;
  for (const part of path.split(".")) {
    if (node === undefined || typeof node !== "object") return undefined;
    node = Array.isArray(node) ? node[Number(part)] : node[part];
  }
  return node;
}
