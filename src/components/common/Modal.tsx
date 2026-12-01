import React, { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  badge?: string;
  children: React.ReactNode;
  maxWidth?: string;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  badge,
  children,
  maxWidth = 'max-w-3xl'
}) => {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else {
      if (dialog.open) {
        dialog.close();
      }
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={title ? titleId : undefined}
      aria-label={title ? undefined : 'Details'}
      onClose={onClose}
      onClick={(e) => {
        // Light dismiss if clicked outside modal body
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      className={`fixed inset-0 m-auto p-0 bg-transparent z-50 w-[92%] ${maxWidth} rounded-2xl shadow-elevated focus:outline-none`}
    >
      <div className="bg-white border border-forest-100 rounded-2xl overflow-hidden flex flex-col max-h-[90dvh]">
        {/* Header */}
        <div className="px-4 py-4 sm:px-6 sm:py-5 bg-ivory-100 border-b border-ivory-300 flex items-center justify-between gap-4">
          <div className="min-w-0 [overflow-wrap:anywhere]">
            {badge && (
              <span className="inline-block px-2.5 py-0.5 rounded text-xs font-semibold uppercase tracking-wider bg-sage-200 text-forest-800 mb-1">
                {badge}
              </span>
            )}
            {title && (
              <h3 id={titleId} className="font-serif text-2xl text-forest-900 leading-snug">
                {title}
              </h3>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 p-2 text-charcoal-500 hover:text-forest-900 hover:bg-ivory-300 rounded-lg transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 md:p-8 overflow-y-auto overscroll-contain text-charcoal-700">
          {children}
        </div>
      </div>
    </dialog>
  );
};
