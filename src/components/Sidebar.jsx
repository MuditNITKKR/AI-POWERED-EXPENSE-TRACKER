import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    ArrowLeftRight,
    Folder,
    Target,
    Sparkles,
    LogOut,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import BrandMark from './BrandMark.jsx';

const navItems = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
    { to: '/categories', label: 'Categories', icon: Folder },
    { to: '/budgets', label: 'Budgets', icon: Target },
    { to: '/insights', label: 'AI Insights', icon: Sparkles },
];

const Sidebar = () => {
    const { user, logout } = useAuth();
    const initial = user?.name?.[0]?.toUpperCase() || 'U';

    return (
        <aside className="w-64 hidden lg:flex flex-col shrink-0 app-surface relative z-10">
            <div className="h-16 flex items-center gap-2 px-6 border-b border-[color:var(--border)]">
                <BrandMark />
            </div>

            <nav className="flex-1 p-3 space-y-1.5">
                {navItems.map(({ to, label, icon: Icon }) => (
                    <NavLink
                        key={to}
                        to={to}
                        end={to === '/'}
                        className={({ isActive }) =>
                            `group relative flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-200 ${
                                isActive
                                    ? 'bg-[var(--surface-strong)] text-[var(--text)] shadow-[0_8px_24px_-16px_rgba(15,23,42,0.35)] before:absolute before:left-0 before:top-2.5 before:bottom-2.5 before:w-1 before:rounded-full before:bg-linear-to-b before:from-violet-500 before:to-blue-500'
                                    : 'text-[var(--text-muted)] hover:bg-[var(--surface-soft)] hover:text-[var(--text)]'
                            }`
                        }
                    >
                        <Icon size={20} strokeWidth={1.85} className="transition-transform duration-200 group-hover:-translate-y-0.5" />
                        {label}
                    </NavLink>
                ))}
            </nav>

            <div className="p-3 border-t border-[color:var(--border)]">
                <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-[var(--surface-strong)] border border-[color:var(--border)] shadow-[0_10px_30px_-24px_rgba(15,23,42,0.3)] transition hover:shadow-[0_14px_36px_-26px_rgba(15,23,42,0.35)]">
                    <div className="h-9 w-9 rounded-full bg-linear-to-br from-violet-500 via-fuchsia-500 to-blue-500 flex items-center justify-center text-white font-semibold text-sm shrink-0 shadow-md shadow-violet-500/20">
                        {initial}
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-[var(--text)] truncate">
                            {user?.name || 'User'}
                        </div>
                        <div className="text-xs text-[var(--text-muted)] truncate">{user?.email}</div>
                    </div>
                    <button
                        onClick={logout}
                        title="Logout"
                        className="p-1.5 rounded-lg text-[var(--text-muted)] hover:bg-rose-500/12 hover:text-rose-500 transition shrink-0"
                    >
                        <LogOut size={16} />
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
