const SummaryCard = ({ title, value, icon: Icon, color, prefix = '$' }) => {
  const colorMap = {
    green: 'from-emerald-500 to-teal-500 shadow-emerald-500/20',
    red: 'from-rose-500 to-pink-500 shadow-rose-500/20',
    blue: 'from-primary-500 to-indigo-500 shadow-primary-500/20',
    purple: 'from-purple-500 to-violet-500 shadow-purple-500/20',
  };

  const iconBgMap = {
    green: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400',
    red: 'bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400',
    blue: 'bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400',
    purple: 'bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400',
  };

  return (
    <div className="glass-card p-6 group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-xl ${iconBgMap[color]}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
      <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">{title}</p>
      <p className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
        {prefix}
        {typeof value === 'number' ? value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : value}
      </p>
    </div>
  );
};

export default SummaryCard;
