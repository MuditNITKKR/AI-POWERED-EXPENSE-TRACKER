import { useEffect } from 'react';
import { X } from 'lucide-react';

const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
};

const Modal = ({ open, onClose, title, children, size = 'md' }) => {
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        if (open) {
            window.addEventListener('keydown', handleEsc);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            window.removeEventListener('keydown', handleEsc);
            document.body.style.overflow = '';
        };
    }, [open, onClose]);

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-950/55 backdrop-blur-md" onClick={onClose} />
            <div className={`relative app-surface-strong rounded-3xl w-full ${sizeClasses[size]} max-h-[90vh] flex flex-col overflow-hidden animate-fade-up`}>
                <div className="flex items-center justify-between p-5 border-b border-[color:var(--border)] shrink-0 bg-[var(--surface-soft)]">
                    <h2 className="font-semibold tracking-tight text-[var(--text)]">{title}</h2>
                    <button onClick={onClose} className="p-1.5 hover:bg-[var(--surface-strong)] rounded-xl text-[var(--text-muted)] transition border border-transparent hover:border-[color:var(--border)]">
                        <X size={18} />
                    </button>
                </div>
                <div className="p-5 overflow-y-auto">{children}</div>
            </div>
        </div>
    );
};

export default Modal;
