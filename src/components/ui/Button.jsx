const variants = {
    primary: 'bg-linear-to-br from-violet-500 via-fuchsia-500 to-blue-500 hover:from-violet-600 hover:via-fuchsia-600 hover:to-blue-600 text-white shadow-[0_14px_30px_-16px_rgba(124,58,237,0.45)] hover:shadow-[0_18px_36px_-18px_rgba(124,58,237,0.55)]',
    secondary: 'bg-[var(--surface)] hover:bg-[var(--surface-strong)] text-[var(--text)] border border-[color:var(--border)] shadow-sm',
    ghost: 'hover:bg-[var(--surface-soft)] text-[var(--text-muted)]',
    danger: 'bg-linear-to-br from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white shadow-[0_14px_30px_-16px_rgba(244,63,94,0.45)]',
    outline: 'border border-[color:var(--border)] hover:bg-[var(--surface-strong)] text-[var(--text-muted)] bg-[var(--surface)] shadow-sm',
};

const sizes = {
    sm: 'px-4 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
};

const Button = ({ variant = 'primary', size = 'md', className = '', children, ...props }) => {
    return (
        <button
            className={`inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
