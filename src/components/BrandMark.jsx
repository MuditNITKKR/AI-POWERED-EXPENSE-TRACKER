import { APP_NAME } from '../config/brand.js';

const BrandMark = ({ compact = false, className = '' }) => {
    return (
        <div className={`inline-flex items-center gap-2 ${className}`} aria-label={APP_NAME}>
            <div className="relative h-10 w-10 rounded-2xl overflow-hidden bg-linear-to-br from-violet-500 via-fuchsia-500 to-blue-500 shadow-[0_16px_32px_-16px_rgba(124,58,237,0.55)] ring-1 ring-white/20">
                <svg viewBox="0 0 40 40" className="absolute inset-0 h-full w-full" aria-hidden="true">
                    <path d="M12 11h6a2 2 0 0 1 2 2v14h7" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    <path d="M12 24h8" stroke="white" strokeWidth="2.8" strokeLinecap="round" fill="none" />
                    <circle cx="28.5" cy="12" r="2.2" fill="white" opacity="0.95" />
                </svg>
            </div>
            {!compact && <span className="font-bold tracking-tight text-[var(--text)]">{APP_NAME}</span>}
        </div>
    );
};

export default BrandMark;
