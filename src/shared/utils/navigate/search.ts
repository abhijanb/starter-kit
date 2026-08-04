export function openSearch() {
  const event = new CustomEvent("app:open-search");
  window.dispatchEvent(event);
}

export function closeSearch() {
  const event = new CustomEvent("app:close-search");
  window.dispatchEvent(event);
}

export function onOpenSearch(handler: () => void) {
  const listener = () => handler();
  window.addEventListener("app:open-search", listener);
  return () => window.removeEventListener("app:open-search", listener);
}

export function onCloseSearch(handler: () => void) {
  const listener = () => handler();
  window.addEventListener("app:close-search", listener);
  return () => window.removeEventListener("app:close-search", listener);
}
