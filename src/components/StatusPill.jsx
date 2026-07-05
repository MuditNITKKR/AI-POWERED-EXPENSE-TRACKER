const styles = {
    income: 'bg-emerald-500/12 text-emerald-600',
    expense: 'bg-rose-500/12 text-rose-600',
    warning: 'bg-amber-500/12 text-amber-600',
    info: 'bg-blue-500/12 text-blue-600',
    critical: 'bg-red-500/12 text-red-600',
    neutral: 'bg-[var(--surface-soft)] text-[var(--text-muted)]',
};

const StatusPill = ({ variant = 'neutral', children }) => {
    return (
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium capitalize ${styles[variant] || styles.neutral}`}>
            {children}
        </span>
    );
};

export default StatusPill;
