import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
} from 'recharts';
import { formatCurrency } from '../../utils/format.js';
import { useTheme } from '../../context/ThemeContext.jsx';

const TransactionTrendChart = ({ data, currency, interval = 3 }) => {
    const { resolvedTheme } = useTheme();
    const dark = resolvedTheme === 'dark';

    if (!data || data.length === 0) {
        return (
            <div className="flex items-center justify-center h-64 text-sm text-[var(--text-muted)]">
                No data yet
            </div>
        );
    }

    return (
        <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                        <linearGradient id="incomeArea" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#A78BFA" stopOpacity={0.45} />
                            <stop offset="100%" stopColor="#A78BFA" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="expenseArea" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#FB923C" stopOpacity={0.45} />
                            <stop offset="100%" stopColor="#FB923C" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={dark ? '#334155' : '#e5e7eb'} vertical={false} />
                    <XAxis
                        dataKey="label"
                        tick={{ fill: dark ? '#94a3b8' : '#6b7280', fontSize: 11 }}
                        tickLine={false}
                        axisLine={false}
                        interval={interval}
                    />
                    <YAxis
                        tick={{ fill: dark ? '#94a3b8' : '#6b7280', fontSize: 11 }}
                        tickLine={false}
                        axisLine={false}
                        width={48}
                    />
                    <Tooltip
                        cursor={{ stroke: dark ? '#475569' : '#cbd5e1', strokeDasharray: '3 3' }}
                        contentStyle={{
                            borderRadius: 12,
                            border: `1px solid ${dark ? '#334155' : '#e2e8f0'}`,
                            boxShadow: dark ? '0 16px 32px -20px rgba(2, 6, 23, 0.65)' : '0 4px 12px rgba(107, 114, 128, 0.15)',
                            fontSize: 12,
                            background: dark ? '#0f172a' : '#ffffff',
                            color: dark ? '#e2e8f0' : '#0f172a',
                        }}
                        formatter={(v) => formatCurrency(v, currency)}
                    />
                    <Legend
                        wrapperStyle={{ fontSize: 12, paddingTop: 12 }}
                        iconType="circle"
                        payload={[
                            { value: 'income', type: 'circle', color: '#7C3AED' },
                            { value: 'expense', type: 'circle', color: '#EA580C' },
                        ]}
                    />
                    <Area
                        type="monotone"
                        dataKey="income"
                        stroke="#7C3AED"
                        strokeWidth={2.5}
                        fill="url(#incomeArea)"
                        activeDot={{ r: 5, strokeWidth: 0 }}
                    />
                    <Area
                        type="monotone"
                        dataKey="expense"
                        stroke="#EA580C"
                        strokeWidth={2.5}
                        fill="url(#expenseArea)"
                        activeDot={{ r: 5, strokeWidth: 0 }}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default TransactionTrendChart;
