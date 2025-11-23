import { useEffect } from 'react';

type HotkeyHandler = (e: KeyboardEvent) => void;

type UseHotkeysOptions = {
  enabled?: boolean;
  ignoreInputs?: boolean;
};

const isEditableTarget = (target: EventTarget | null) => {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName.toLowerCase();
  return tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable;
};

export const useHotkeys = (map: Record<string, HotkeyHandler>, options: UseHotkeysOptions = {}) => {
  const { enabled = true, ignoreInputs = true } = options;

  useEffect(() => {
    if (!enabled) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (ignoreInputs && isEditableTarget(e.target)) return;

      const handler = map[e.code] || map[e.key];
      if (!handler) return;

      handler(e);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enabled, ignoreInputs, map]);
};
