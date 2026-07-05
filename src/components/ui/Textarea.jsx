const Textarea = ({ label, error, className = '', ...props }) => {
    return (
        <div className="space-y-1.5">
            {label && <label className="block text-sm font-medium text-[var(--text)]">{label}</label>}
            <textarea
                className={`w-full px-3 py-2 rounded-2xl border app-input text-sm focus:outline-none ${className}`}
                {...props}
            />
            {error && <p className="text-xs text-rose-500">{error}</p>}
        </div>
    );
};

export default Textarea;
