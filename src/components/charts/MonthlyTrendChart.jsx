import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
} from 'recharts';
import { formatMonth, formatCurrency } from '../../utils/format.js';
import { useTheme } from '../../context/ThemeContext.jsx';

const MonthlyTrendChart = ({ data, currency }) => {
    const { resolvedTheme } = useTheme();
    const dark = resolvedTheme === 'dark';

    if (!data || data.length === 0) {
        return (
            <div className="flex items-center justify-center h-64 text-sm text-[var(--text-muted)]">
                No data yet
            </div>
        );
    }

    const formatted = data.map((d) => ({
        month: formatMonth(d.month),
        income: parseFloat(d.income),
        expense: parseFloat(d.expense),
    }));

    return (
        <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={formatted} barCategoryGap="35%" barGap={6}>
                    <defs>
                        <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#A78BFA" />
                            <stop offset="100%" stopColor="#7C3AED" />
                        </linearGradient>
                        <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#FB923C" />
                            <stop offset="100%" stopColor="#EA580C" />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={dark ? '#334155' : '#e5e7eb'} vertical={false} />
                    <XAxis
                        dataKey="month"
                        tick={{ fill: dark ? '#94a3b8' : '#6b7280', fontSize: 12 }}
                        tickLine={false}
                        axisLine={false}
                    />
                    <YAxis
                        tick={{ fill: dark ? '#94a3b8' : '#6b7280', fontSize: 12 }}
                        tickLine={false}
                        axisLine={false}
                        width={48}
                    />
                    <Tooltip
                        cursor={false}
                        contentStyle={{
                            borderRadius: 12,
                            border: `1px solid ${dark ? '#334155' : '#e2e8f0'}`,
                            boxShadow: dark ? '0 16px 32px -20px rgba(2, 6, 23, 0.65)' : '0 4px 12px rgba(107, 114, 128, 0.15)',
                            fontSize: 12,
                            background: dark ? '#0f172a' : '#ffffff',
                            color: dark ? '#e2e8f0' : '#0f172a',
                        }}
                        formatter={(value) => formatCurrency(value, currency)}
                    />
                    <Legend
                        wrapperStyle={{ fontSize: 12, paddingTop: 12 }}
                        iconType="circle"
                        payload={[
                            { value: 'income', type: 'circle', color: '#7C3AED' },
                            { value: 'expense', type: 'circle', color: '#EA580C' },
                        ]}
                    />
                    <Bar
                        dataKey="income"
                        fill="url(#incomeGradient)"
                        radius={[10, 10, 10, 10]}
                        background={{ fill: dark ? '#1e293b' : '#f1f5f9', radius: 10 }}
                    />
                    <Bar
                        dataKey="expense"
                        fill="url(#expenseGradient)"
                        radius={[10, 10, 10, 10]}
                        background={{ fill: dark ? '#1e293b' : '#f1f5f9', radius: 10 }}
                    />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default MonthlyTrendChart;
