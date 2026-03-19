import { useEffect, useState } from 'react';
import api from '../utils/api';
import SummaryCard from '../components/SummaryCard';
import TransactionItem from '../components/TransactionItem';
import SpendingByCategory from '../components/charts/SpendingByCategory';
import IncomeVsExpense from '../components/charts/IncomeVsExpense';
import { HiOutlineBanknotes, HiOutlineArrowTrendingUp, HiOutlineArrowTrendingDown, HiOutlineScale } from 'react-icons/hi2';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchSummary = async () => {
    try {
      const { data } = await api.get('/dashboard/summary');
      setSummary(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Dakhliga bilaha ee ku soo gala</p>
        </div>
        <button
          onClick={() => navigate('/add-transaction')}
          className="btn-primary text-sm"
          id="add-transaction-btn"
        >
          + Add Transaction
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <SummaryCard
          title="Total Income"
          value={summary?.totalIncome || 0}
          icon={HiOutlineArrowTrendingUp}
          color="green"
        />
        <SummaryCard
          title="Total Expenses"
          value={summary?.totalExpenses || 0}
          icon={HiOutlineArrowTrendingDown}
          color="red"
        />
        <SummaryCard
          title="Balance"
          value={summary?.balance || 0}
          icon={HiOutlineScale}
          color="blue"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SpendingByCategory data={summary?.categoryBreakdown} />
        <IncomeVsExpense data={summary?.monthlyBreakdown} />
      </div>

      {/* Recent transactions */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Recent Transactions</h2>
          <button
            onClick={() => navigate('/transactions')}
            className="btn-ghost text-sm text-primary-500"
          >
            View All →
          </button>
        </div>
        <div className="space-y-3">
          {summary?.recentTransactions?.length === 0 ? (
            <div className="glass-card p-8 text-center text-gray-400">
              <HiOutlineBanknotes className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No transactions yet. Start by adding your first one!</p>
            </div>
          ) : (
            summary?.recentTransactions?.map((tx) => (
              <TransactionItem key={tx._id} transaction={tx} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
