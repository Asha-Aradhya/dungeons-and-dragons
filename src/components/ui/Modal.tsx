import { KeyboardEvent, ReactNode, useEffect, useId, useRef } from 'react';

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  modalWidth?: string;
};

const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

export const Modal = ({ open, onClose, title, children, modalWidth = 'max-w-lg' }: ModalProps) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  // On open, move focus into the dialog; on close, restore it to whatever was focused before.
  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();
    return () => previouslyFocused?.focus();
  }, [open]);

  if (!open) return null;

  // Escape closes; Tab is trapped so focus can't leave the dialog (keyed off the element, not window).
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') return onClose();
    if (e.key !== 'Tab') return;

    const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE);
    if (!focusables || focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <div className="z-50 fixed inset-0 flex justify-center items-center p-4">
      {/* Backdrop is a real button so click-to-close stays keyboard-accessible. */}
      <button aria-label="Close" onClick={onClose} className="absolute inset-0 bg-black/40 cursor-default" />
      {/* A dialog legitimately handles keys (Escape + focus trap); the rule's "non-interactive" check is a false positive here. */}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onKeyDown={onKeyDown}
        className={`z-10 relative bg-white shadow-xl rounded-xl focus:outline-none w-full ${modalWidth} max-h-[90vh] overflow-y-auto`}
      >
        <div className="flex justify-between items-center px-5 py-4 border-b border-line">
          <h2 id={titleId} className="font-bold text-ink text-lg">
            {title}
          </h2>
          <button onClick={onClose} aria-label="Close dialog" className="text-muted hover:text-ink text-xl leading-none">
            ✕
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
};
