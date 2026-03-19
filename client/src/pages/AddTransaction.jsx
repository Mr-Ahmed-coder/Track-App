import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../utils/api';
import toast from 'react-hot-toast';

const CATEGORIES = [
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

const AddTransaction = () => {
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('edit');
  const navigate = useNavigate();

  const [form, setForm] = useState({
    amount: '',
    type: 'expense',
    category: 'food',
    date: new Date().toISOString().split('T')[0],
    note: '',
  });
  const [loading, setLoading] = useState(false);

  // If editing, fetch existing transaction
  useEffect(() => {
    if (editId) {
      const fetchTransaction = async () => {
        try {
          const { data } = await api.get('/transactions');
          const tx = data.find((t) => t._id === editId);
          if (tx) {
            setForm({
              amount: tx.amount.toString(),
              type: tx.type,
              category: tx.category,
              date: new Date(tx.date).toISOString().split('T')[0],
              note: tx.note || '',
            });
          }
        } catch (err) {
          toast.error('Failed to load transaction');
        }
      };
      fetchTransaction();
    }
  }, [editId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...form,
        amount: parseFloat(form.amount),
      };

      if (editId) {
        await api.patch(`/transactions/${editId}`, payload);
        toast.success('Transaction updated!');
      } else {
        await api.post('/transactions', payload);
        toast.success('Transaction added!');
      }
      navigate('/transactions');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
          {editId ? 'Edit Transaction' : 'Add Transaction'}
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          {editId ? 'Update your transaction details' : 'Record a new income or expense'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="glass-card p-6 sm:p-8 space-y-5">
        {/* Type toggle */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Type</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setForm({ ...form, type: 'income' })}
              className={`py-3 rounded-xl font-semibold text-sm transition-all duration-200 tracking-[.15em] ${
                form.type === 'income'
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                  : 'bg-gray-100 dark:bg-surface-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-surface-700/80'
              }`}
              id="type-income"
            >
              💰 kharashka ku soo galey
            </button>
            <button
              type="button"
              onClick={() => setForm({ ...form, type: 'expense' })}
              className={`py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                form.type === 'expense'
                  ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/30'
                  : 'bg-gray-100 dark:bg-surface-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-surface-700/80'
              }`}
              id="type-expense"
            >
              💸 kharashka ka baxey
            </button>
          </div>
        </div>

        {/* Amount */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Amount</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-semibold">$</span>
            <input
              type="number"
              name="amount"
              value={form.amount}
              onChange={handleChange}
              className="input-field pl-8"
              placeholder="0.00"
              step="0.01"
              min="0.01"
              required
              id="amount-input"
            />
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Category</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="input-field capitalize"
            id="category-select"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Date</label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="input-field"
            required
            id="date-input"
          />
        </div>

        {/* Note */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Note (optional)</label>
          <textarea
            name="note"
            value={form.note}
            onChange={handleChange}
            className="input-field resize-none"
            rows={3}
            placeholder="Add a note..."
            id="note-input"
          />
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="btn-ghost flex-1"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="btn-primary flex-1 flex items-center justify-center"
            id="save-transaction"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : editId ? (
              'Update Transaction'
            ) : (
              'Add Transaction'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTransaction;
