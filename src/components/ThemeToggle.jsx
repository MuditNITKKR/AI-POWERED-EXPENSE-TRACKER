import { Monitor, Moon, SunMedium } from 'lucide-react';
import { useTheme } from '../context/ThemeContext.jsx';

const options = [
    { value: 'light', label: 'Light', icon: SunMedium },
    { value: 'system', label: 'System', icon: Monitor },
    { value: 'dark', label: 'Dark', icon: Moon },
];

const ThemeToggle = ({ className = '' }) => {
    const { theme, setTheme } = useTheme();

    return (
        <div className={`inline-flex items-center gap-1 rounded-full border border-[color:var(--border)] bg-[var(--surface-soft)] p-1 ${className}`}>
            {options.map(({ value, label, icon: Icon }) => {
                const active = theme === value;
                return (
                    <button
                        key={value}
                        type="button"
                        onClick={() => setTheme(value)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                            active
                                ? 'bg-[var(--surface)] text-[var(--text)] shadow-sm'
                                : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                        }`}
                        aria-pressed={active}
                        aria-label={`Switch theme to ${label}`}
                    >
                        <Icon size={14} />
                        <span className="hidden sm:inline">{label}</span>
                    </button>
                );
            })}
        </div>
    );
};

export default ThemeToggle;