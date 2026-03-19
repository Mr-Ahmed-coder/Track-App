import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import TransactionItem from '../components/TransactionItem';
import toast from 'react-hot-toast';
import { HiOutlineFunnel, HiOutlineArrowDownTray, HiOutlineBanknotes } from 'react-icons/hi2';

const CATEGORIES = [
  // 'all',
  // 'salary',
  // 'freelance',
  // 'investment',
  // 'food',
  // 'rent',
  // 'transport',
  // 'shopping',
  // 'entertainment',
  // 'health',
  // 'education',
  // 'utilities',
  // 'other',
  'Biilkaagi',
  'freelance',
  'investment',
  'cunto',
  'kiro',
  'safar',
  'shopping',
  'Magaalaysi',
  'Arimaha cafimaadkaga',
  'waxbarasho',
  'boooda booda',
  'other',
];

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ category: 'all', type: 'all' });
  const navigate = useNavigate();

  const fetchTransactions = async () => {
    try {
      const params = {};
      if (filter.category !== 'all') params.category = filter.category;
      if (filter.type !== 'all') params.type = filter.type;
      const { data } = await api.get('/transactions', { params });
      setTransactions(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [filter]);

  const handleEdit = (tx) => {
    navigate(`/add-transaction?edit=${tx._id}`);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this transaction?')) return;
    try {
      await api.delete(`/transactions/${id}`);
      setTransactions((prev) => prev.filter((t) => t._id !== id));
      toast.success('Transaction deleted');
    } catch (err) {
      toast.error('Failed to delete');
    }
  };

  const exportCSV = () => {
    if (transactions.length === 0) {
      toast.error('No transactions to export');
      return;
    }

    const headers = ['Date', 'Type', 'Category', 'Amount', 'Note'];
    const rows = transactions.map((tx) => [
      new Date(tx.date).toLocaleDateString(),
      tx.type,
      tx.category,
      tx.amount.toFixed(2),
      `"${(tx.note || '').replace(/"/g, '""')}"`,
    ]);

    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fintrack_transactions_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('CSV exported!');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Transaction History</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            {transactions.length} transaction{transactions.length !== 1 ? 's' : ''}
          </p>
        </div>
        <button
          onClick={exportCSV}
          className="btn-ghost flex items-center gap-2 text-sm border border-gray-200 dark:border-surface-700"
          id="export-csv"
        >
          <HiOutlineArrowDownTray className="w-4 h-4" />
          statement daabaco
        </button>
      </div>

      {/* Filters */}
      <div className="glass-card p-4 flex flex-wrap items-center gap-3">
        <HiOutlineFunnel className="w-5 h-5 text-gray-400" />
        <select
          value={filter.type}
          onChange={(e) => setFilter({ ...filter, type: e.target.value })}
          className="input-field w-auto text-sm py-2"
          id="filter-type"
        >
          <option value="all">All Types</option>
          <option value="income">Totalka guud ku soo galay</option>
          <option value="expense">Totalka kharashka ka baxay</option>
        </select>
        <select
          value={filter.category}
          onChange={(e) => setFilter({ ...filter, category: e.target.value })}
          className="input-field w-auto text-sm py-2 capitalize"
          id="filter-category"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat === 'all' ? 'All Categories' : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {/* Transaction list */}
      {loading ? (
        <div className="flex items-center justify-center h-40">
          <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : transactions.length === 0 ? (
        <div className="glass-card p-12 text-center text-gray-400">
          <HiOutlineBanknotes className="w-16 h-16 mx-auto mb-4 opacity-40" />
          <p className="text-lg font-medium">No transactions found</p>
          <p className="text-sm mt-1">Try changing the filters or add a new transaction.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {transactions.map((tx) => (
            <TransactionItem
              key={tx._id}
              transaction={tx}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Transactions;
