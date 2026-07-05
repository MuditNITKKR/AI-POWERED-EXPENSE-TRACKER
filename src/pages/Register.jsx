import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Eye, EyeOff, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import AuthHero from '../components/AuthHero.jsx';
import Spinner from '../components/Spinner.jsx';
import ThemeToggle from '../components/ThemeToggle.jsx';
import BrandMark from '../components/BrandMark.jsx';

const CURRENCIES = [
    { value: 'USD', label: 'USD - US Dollar' },
    { value: 'EUR', label: 'EUR - Euro' },
    { value: 'GBP', label: 'GBP - British Pound' },
    { value: 'INR', label: 'INR - Indian Rupee' },
    { value: 'JPY', label: 'JPY - Japanese Yen' },
    { value: 'CAD', label: 'CAD - Canadian Dollar' },
    { value: 'AUD', label: 'AUD - Australian Dollar' },
];

const Register = () => {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        currency: 'USD',
    });
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const onSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await register(form);
            toast.success('Account created!');
            navigate('/');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-shell min-h-screen flex">
            <div className="flex-1 flex flex-col px-6 sm:px-10 lg:px-14 py-8 order-1">
                <div className="flex justify-between items-center gap-4">
                    <BrandMark />
                    <ThemeToggle />
                </div>

                <div className="flex-1 flex items-center justify-center py-10">
                    <div className="w-full max-w-md app-surface-strong rounded-[2rem] p-7 sm:p-8 animate-fade-up">
                        <h2 className="text-4xl font-bold text-[var(--text)] tracking-tight mb-2">Sign Up</h2>
                        <p className="text-[var(--text-muted)] mb-10">Create your account in seconds</p>

                        <form onSubmit={onSubmit} className="space-y-5">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-[var(--text)]">Name</label>
                                <input
                                    required
                                    value={form.name}
                                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    className="w-full rounded-2xl px-5 py-4 text-sm shadow-sm shadow-slate-900/[0.03] transition app-input hover:bg-[var(--surface-strong)]"
                                    placeholder="Alex"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-[var(--text)]">Email</label>
                                <input
                                    type="email"
                                    required
                                    value={form.email}
                                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    className="w-full rounded-2xl px-5 py-4 text-sm shadow-sm shadow-slate-900/[0.03] transition app-input hover:bg-[var(--surface-strong)]"
                                    placeholder="you@example.com"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-[var(--text)]">Password</label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        required
                                        minLength={6}
                                        value={form.password}
                                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                                        className="w-full rounded-2xl px-5 py-4 pr-12 text-sm shadow-sm shadow-slate-900/[0.03] transition app-input hover:bg-[var(--surface-strong)]"
                                        placeholder="At least 6 characters"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((v) => !v)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text)] transition"
                                        tabIndex={-1}
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-[var(--text)]">Currency</label>
                                <div className="relative">
                                    <select
                                        value={form.currency}
                                        onChange={(e) => setForm({ ...form, currency: e.target.value })}
                                        className="w-full appearance-none rounded-2xl px-5 py-4 pr-12 text-sm shadow-sm shadow-slate-900/[0.03] transition app-input cursor-pointer hover:bg-[var(--surface-strong)]"
                                    >
                                        {CURRENCIES.map((c) => (
                                            <option key={c.value} value={c.value}>
                                                {c.label}
                                            </option>
                                        ))}
                                    </select>
                                    <ChevronDown
                                        size={18}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full inline-flex items-center justify-center gap-2 bg-linear-to-br from-violet-500 via-fuchsia-500 to-blue-500 active:from-violet-600 active:to-blue-600 text-white font-semibold py-4 rounded-2xl transition shadow-[0_18px_36px_-18px_rgba(124,58,237,0.5)] disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {loading ? (
                                    <>
                                        <Spinner size="sm" />
                                        Creating account...
                                    </>
                                ) : (
                                    'Create Account'
                                )}
                            </button>
                        </form>

                        <p className="text-center mt-8 text-sm text-[var(--text-muted)]">
                            Already have an account?{' '}
                            <Link to="/login" className="text-violet-600 font-semibold hover:text-violet-700 transition">
                                Sign in
                            </Link>
                        </p>
                    </div>
                </div>

                <div className="flex justify-start gap-6 text-xs text-[var(--text-muted)]">
                    <a className="hover:text-[var(--text)] transition cursor-pointer">Privacy Policy</a>
                    <a className="hover:text-[var(--text)] transition cursor-pointer">Terms</a>
                    <a className="hover:text-[var(--text)] transition cursor-pointer">FAQ</a>
                </div>
            </div>

            <div className="hidden lg:flex lg:w-1/2 xl:w-[55%] order-2">
                <AuthHero headline="Begin" subheadline="your financial journey" />
            </div>
        </div>
    );
};

export default Register;
