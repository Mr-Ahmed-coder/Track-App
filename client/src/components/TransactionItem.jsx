import { HiOutlinePencilSquare, HiOutlineTrash } from 'react-icons/hi2';

const TransactionItem = ({ transaction, onEdit, onDelete }) => {
  const { amount, type, category, date, note } = transaction;

  return (
    <div className="glass-card p-4 flex items-center justify-between gap-4 group hover:shadow-lg transition-all duration-200">
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold ${
            type === 'income'
              ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400'
              : 'bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400'
          }`}
        >
          {type === 'income' ? '+' : '−'}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-gray-900 dark:text-white truncate capitalize">
            {category}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
            {note || 'No note'} · {new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span
          className={`font-bold text-lg ${
            type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
          }`}
        >
          {type === 'income' ? '+' : '−'}${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </span>

        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          {onEdit && (
            <button
              onClick={() => onEdit(transaction)}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-surface-700 text-gray-500 dark:text-gray-400 transition-colors"
              aria-label="Edit"
            >
              <HiOutlinePencilSquare className="w-4 h-4" />
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(transaction._id)}
              className="p-2 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-900/20 text-gray-500 hover:text-rose-500 dark:text-gray-400 transition-colors"
              aria-label="Delete"
            >
              <HiOutlineTrash className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TransactionItem;
