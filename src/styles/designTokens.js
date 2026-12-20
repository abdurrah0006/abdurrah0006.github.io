export const MARK_TEXT = "</AR>";

export function readTime(style, name) {
  const value = style.getPropertyValue(name).trim();
  return parseFloat(value) * (value.endsWith("ms") ? 1 : 1000);
}
