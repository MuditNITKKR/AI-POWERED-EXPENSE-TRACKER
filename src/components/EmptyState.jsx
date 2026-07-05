const EmptyState = ({ icon: Icon, title, description, action }) => {
    return (
        <div className="flex flex-col items-center justify-center py-16 text-center">
            {Icon && (
                <div className="h-12 w-12 rounded-full bg-[var(--surface-soft)] flex items-center justify-center mb-4 border border-[color:var(--border)]">
                    <Icon size={24} className="text-[var(--text-muted)]" />
                </div>
            )}
            <h3 className="font-semibold text-[var(--text)] mb-1">{title}</h3>
            {description && <p className="text-sm text-[var(--text-muted)] max-w-sm">{description}</p>}
            {action && <div className="mt-4">{action}</div>}
        </div>
    );
};

export default EmptyState;
