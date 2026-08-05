export function scrollUp(amount = 100) {
  window.scrollBy({ top: -amount, behavior: "smooth" });
}

export function scrollDown(amount = 100) {
  window.scrollBy({ top: amount, behavior: "smooth" });
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export function scrollToBottom() {
  window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
}

export function scrollToElement(element: HTMLElement, offset = 0) {
  const top = element.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: "smooth" });
}
