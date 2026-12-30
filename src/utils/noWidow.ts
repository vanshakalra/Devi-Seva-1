/** Joins the last `n` words with non-breaking spaces so a line never ends with a lone word (no widows). */
export function noWidow(text: string, n = 2): string {
  const words = text.split(' ');
  if (words.length <= n) return text;
  return words.slice(0, -n).join(' ') + ' ' + words.slice(-n).join('\u00a0');
}
