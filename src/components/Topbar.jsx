import { Bell, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import ThemeToggle from './ThemeToggle.jsx';

const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
};

const formatToday = () =>
    new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
    });

const Topbar = () => {
    const { user } = useAuth();
    const firstName = user?.name?.split(' ')[0] || '';

    return (
        <header className="relative h-16 app-surface flex items-center justify-between px-5 sm:px-6 shrink-0 z-10">
            <div>
                <div className="text-sm font-semibold text-[var(--text)] tracking-tight">
                    {greeting()}{firstName && `, ${firstName}`} 👋
                </div>
                <div className="text-xs text-[var(--text-muted)]">{formatToday()}</div>
            </div>

            <div className="flex items-center gap-2">
                <ThemeToggle className="hidden md:inline-flex" />
                <button
                    title="Search"
                    className="h-9 w-9 rounded-full text-[var(--text-muted)] hover:bg-[var(--surface-soft)] hover:text-[var(--text)] flex items-center justify-center transition border border-transparent hover:border-[color:var(--border)]"
                >
                    <Search size={17} />
                </button>
                <button
                    title="Notifications"
                    className="relative h-9 w-9 rounded-full text-[var(--text-muted)] hover:bg-[var(--surface-soft)] hover:text-[var(--text)] flex items-center justify-center transition border border-transparent hover:border-[color:var(--border)]"
                >
                    <Bell size={17} />
                    <span className="absolute top-2 right-2 h-2 w-2 bg-rose-500 rounded-full ring-2 ring-[var(--surface-strong)]" />
                </button>
            </div>
        </header>
    );
};

export default Topbar;
