import { useEffect, useRef, type RefObject } from 'react';

/**
 * Dismisses an open modal, drawer, popup, or expanded panel when the user
 * clicks/taps outside `ref.current` (including `<dialog>::backdrop`) or presses `Escape`.
 */
export function useOutsideDismiss<T extends HTMLElement = HTMLElement>(
  ref: RefObject<T | null>,
  isOpen: boolean,
  onClose: () => void,
): void {
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    let dismissed = false;
    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      onCloseRef.current();
    };

    const handlePointerDown = (event: PointerEvent | MouseEvent) => {
      const el = ref.current;
      if (!el) return;

      const target = event.target as Node | null;

      // Ignore clicks intended for a modal dialog layered on top of an inline panel.
      const isModalLayer =
        el instanceof HTMLDialogElement || el.getAttribute('aria-modal') === 'true';
      if (!isModalLayer && document.querySelector('dialog[open], [aria-modal="true"]')) {
        return;
      }

      // Native <dialog> opened via showModal() dispatches backdrop clicks with target === dialog.
      if (el instanceof HTMLDialogElement) {
        if (!el.open) return;
        if (target === el) {
          const rect = el.getBoundingClientRect();
          const outsideRect =
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;
          if (outsideRect) dismiss();
          return;
        }
      }

      if (target && !el.contains(target)) {
        dismiss();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      const el = ref.current;
      if (!el) return;

      const isModalLayer =
        el instanceof HTMLDialogElement || el.getAttribute('aria-modal') === 'true';
      if (!isModalLayer && document.querySelector('dialog[open], [aria-modal="true"]')) {
        return;
      }

      event.preventDefault();
      dismiss();
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown, true);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [ref, isOpen]);
}
