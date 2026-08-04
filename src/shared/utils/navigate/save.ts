const listeners = new Map<string, (() => void)[]>();

export function save() {
  const event = new CustomEvent("app:save");
  window.dispatchEvent(event);
}

export function onSave(handler: () => void) {
  const event = "app:save";
  const existing = listeners.get(event) || [];
  existing.push(handler);
  listeners.set(event, existing);

  const listener = () => handler();
  window.addEventListener(event, listener);
  return () => {
    window.removeEventListener(event, listener);
    const handlers = listeners.get(event) || [];
    listeners.set(event, handlers.filter((h) => h !== handler));
  };
}
