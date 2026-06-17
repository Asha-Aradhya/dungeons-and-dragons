import { ReactNode } from 'react';
import { Modal } from '@components/ui/Modal';

type ConfirmDialogProps = {
  open: boolean;
  title: string;
  message: ReactNode;
  confirmLabel?: string;
  pendingLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  pending?: boolean;
  danger?: boolean;
};

export const ConfirmDialog = ({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  pendingLabel = 'Working…',
  onConfirm,
  onCancel,
  pending,
  danger,
}: ConfirmDialogProps) => (
  <Modal open={open} onClose={onCancel} title={title}>
    <div className="text-ink">{message}</div>
    <div className="flex justify-end gap-2 mt-5">
      <button onClick={onCancel} className="px-4 py-2 border border-line rounded-lg text-ink">
        Cancel
      </button>
      <button
        onClick={onConfirm}
        disabled={pending}
        className={`disabled:opacity-50 px-4 py-2 rounded-lg font-medium text-white ${
          danger ? 'bg-red-600 hover:bg-red-700' : 'bg-brand hover:bg-brand-ink'
        }`}
      >
        {pending ? pendingLabel : confirmLabel}
      </button>
    </div>
  </Modal>
);
