import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const IncomeVsExpense = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="glass-card p-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Income vs Expenses</h3>
        <div className="flex items-center justify-center h-64 text-gray-400">
          No data yet
        </div>
      </div>
    );
  }

  // Transform monthly breakdown into chart-friendly format
  const monthMap = {};
  data.forEach((item) => {
    const key = `${MONTHS[item._id.month - 1]} ${item._id.year}`;
    if (!monthMap[key]) monthMap[key] = { name: key, income: 0, expense: 0 };
    monthMap[key][item._id.type] = item.total;
  });

  const chartData = Object.values(monthMap);

  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Income vs Expenses</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData} barGap={8}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(156,163,175,0.2)" />
          <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#9ca3af' }} />
          <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} />
          <Tooltip
            formatter={(value) => `$${value.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
            contentStyle={{
              background: 'rgba(255,255,255,0.95)',
              border: 'none',
              borderRadius: '12px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
            }}
          />
          <Legend />
          <Bar dataKey="income" fill="#10b981" radius={[6, 6, 0, 0]} name="Income" />
          <Bar dataKey="expense" fill="#f43f5e" radius={[6, 6, 0, 0]} name="Expense" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default IncomeVsExpense;
