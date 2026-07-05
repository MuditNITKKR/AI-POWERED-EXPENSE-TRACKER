const Input = ({ label, error, className = '', ...props }) => {
    return (
        <div className="space-y-1.5">
            {label && <label className="block text-sm font-medium text-[var(--text)] tracking-tight">{label}</label>}
            <input
                className={`w-full px-4 py-2.5 rounded-2xl border app-input text-sm shadow-sm shadow-slate-900/[0.03] transition ${className}`}
                {...props}
            />
            {error && <p className="text-xs text-rose-500">{error}</p>}
        </div>
    );
};

export default Input;
