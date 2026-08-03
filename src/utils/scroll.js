export function scrollToSection(selector) {
  const el = document.querySelector(selector);
  if (!el) return;
  if (window.lenis) {
    window.lenis.scrollTo(el, { offset: -80 });
  } else {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}
