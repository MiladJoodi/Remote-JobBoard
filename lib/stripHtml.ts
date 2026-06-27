export function stripHtml(html: string) {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function cleanJobDescription(html: string) {
  return html
    .replace(/(<br\s*\/?>\s*){2,}/gi, "</p><p>")
    .replace(/<br\s*\/?>/gi, " ");
}