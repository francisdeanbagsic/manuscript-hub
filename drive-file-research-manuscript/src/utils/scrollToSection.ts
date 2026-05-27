/** Matches fixed nav height + top offset (see index.css --scroll-padding) */
export const SCROLL_PADDING = 76;

export function scrollToSection(id: string, behavior: ScrollBehavior = 'smooth') {
  const el = document.getElementById(id);
  if (!el) return;

  const top = el.getBoundingClientRect().top + window.scrollY - SCROLL_PADDING;
  window.scrollTo({ top: Math.max(0, top), behavior });
}
