import { AlertTriangle } from 'lucide-react';
import { Button } from './Button';

interface DeleteConfirmationModalProps {
    title?: string;
    description: string;
    onClose: () => void;
    onConfirm: () => void;
    confirmText?: string;
    cancelText?: string;
}

export function DeleteConfirmationModal({
    title = "REMOVER ITEM?",
    description,
    onClose,
    onConfirm,
    confirmText = "REMOVER",
    cancelText = "CANCELAR"
}: DeleteConfirmationModalProps) {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-brutal-black/60 backdrop-blur-sm transition-opacity" onClick={onClose} />

            <div className="relative bg-white border-4 border-brutal-black shadow-[12px_12px_0_var(--color-brutal-black)] w-full max-w-sm p-8 text-center animate-scale-in">

                {/* Icon Box */}
                <div className="w-16 h-16 border-4 border-brutal-danger bg-red-50 flex items-center justify-center mx-auto mb-6">
                    <AlertTriangle className="w-8 h-8 text-brutal-danger" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-black uppercase tracking-tighter text-brutal-black mb-2 leading-none">
                    {title}
                </h3>

                <p className="text-xs font-bold text-brutal-gray-400 uppercase tracking-widest mb-8">
                    {description}
                </p>

                {/* Actions */}
                <div className="flex gap-4">
                    <Button
                        onClick={onClose}
                        className="flex-1 bg-white border-2 border-brutal-black hover:bg-brutal-gray-50"
                    >
                        {cancelText}
                    </Button>
                    <Button
                        variant="danger"
                        onClick={onConfirm}
                        className="flex-1"
                    >
                        {confirmText}
                    </Button>
                </div>
            </div>
        </div>
    );
}
