import { useEffect } from "react";

interface UseKeyboardNavigationOptions {
  keys: string;
  handler: (e: KeyboardEvent) => void;
  preventDefault?: boolean;
  enabled?: boolean;
  element?: HTMLElement | null;
}

export function useKeyboardNavigation({
  keys,
  handler,
  preventDefault = true,
  enabled = true,
  element,
}: UseKeyboardNavigationOptions) {
  useEffect(() => {
    if (!enabled) return;

    const target = element || window;
    const keysList = keys.toLowerCase().split("+");

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();

      const match = keysList.every((k) => {
        if (k === "ctrl" || k === "control") return e.ctrlKey;
        if (k === "alt") return e.altKey;
        if (k === "shift") return e.shiftKey;
        if (k === "meta" || k === "cmd") return e.metaKey;
        return key === k;
      });

      if (match) {
        if (preventDefault) e.preventDefault();
        handler(e);
      }
    };

    target.addEventListener("keydown", handleKeyDown as EventListener);
    return () => target.removeEventListener("keydown", handleKeyDown as EventListener);
  }, [keys, handler, preventDefault, enabled, element]);
}

/**
 * Usage:
 *
 * useKeyboardNavigation({
 *   keys: "ctrl+k",
 *   handler: () => openSearch(),
 * });
 *
 * useKeyboardNavigation({
 *   keys: "Escape",
 *   handler: () => closeModal(),
 *   enabled: isModalOpen,
 * });
 */
