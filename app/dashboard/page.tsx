'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';

interface User {
  id: string;
  name: string;
  email: string;
  is_admin: boolean;
}

interface Deal {
  id: string;
  client_name: string;
  deal_amount: number;
  cash_collected: number;
  commission: number;
  status: string;
  submitted_at: string;
  notes?: string;
  rejection_reason?: string;
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [deals, setDeals] = useState<Deal[]>([]);
  const [showNewDealForm, setShowNewDealForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const [clientName, setClientName] = useState('');
  const [dealAmount, setDealAmount] = useState('');
  const [cashCollected, setCashCollected] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      router.push('/');
      return;
    }

    const userData = JSON.parse(userStr);
    if (userData.is_admin) {
      router.push('/admin');
      return;
    }

    setUser(userData);
    loadDeals(userData.id);
  }, [router]);

  const loadDeals = async (repId: string) => {
    try {
      const response = await fetch(`/api/deals?rep_id=${repId}`);
      const data = await response.json();
      setDeals(data.deals || []);
    } catch (error) {
      console.error('Error loading deals:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitDeal = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const commission = Number(cashCollected) * 0.20;

      const response = await fetch('/api/deals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rep_id: user!.id,
          rep_name: user!.name,
          client_name: clientName,
          deal_amount: Number(dealAmount),
          cash_collected: Number(cashCollected),
          commission,
          notes,
        }),
      });

      if (!response.ok) throw new Error('Failed to submit deal');

      setClientName('');
      setDealAmount('');
      setCashCollected('');
      setNotes('');
      setShowNewDealForm(false);
      await loadDeals(user!.id);
      alert('Deal submitted successfully!');
    } catch (error) {
      alert('Error submitting deal. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  const approvedEarnings = deals
    .filter(d => d.status === 'approved' || d.status === 'paid')
    .reduce((sum, d) => sum + d.commission, 0);

  const pendingEarnings = deals
    .filter(d => d.status === 'pending')
    .reduce((sum, d) => sum + d.commission, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-emerald-50 to-cyan-50">
      {/* Header */}
      <header className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <img src="/logo.png" alt="OpClicks" className="h-10 w-10" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Earnings</h1>
                <p className="text-sm text-gray-600 font-medium">Welcome back, {user?.name}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-semibold text-gray-700 hover:text-opclicks-teal transition"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-3xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="bg-gradient-to-br from-orange-400 to-orange-500 rounded-2xl p-3 shadow-md">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div className="text-sm font-semibold text-gray-500 mb-1">Total Earnings</div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              ${approvedEarnings.toFixed(2)}
            </div>
            <div className="text-xs text-gray-500 font-medium">Approved & Paid</div>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="bg-gradient-to-br from-cyan-400 to-cyan-500 rounded-2xl p-3 shadow-md">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div className="text-sm font-semibold text-gray-500 mb-1">Pending</div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              ${pendingEarnings.toFixed(2)}
            </div>
            <div className="text-xs text-gray-500 font-medium">Awaiting Approval</div>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="bg-gradient-to-br from-purple-400 to-purple-500 rounded-2xl p-3 shadow-md">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
            </div>
            <div className="text-sm font-semibold text-gray-500 mb-1">Total Deals</div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {deals.length}
            </div>
            <div className="text-xs text-gray-500 font-medium">All Time</div>
          </div>
        </div>

        {/* New Deal Button */}
        <div className="mb-6">
          <button
            onClick={() => setShowNewDealForm(!showNewDealForm)}
            className="bg-gradient-to-r from-opclicks-green to-opclicks-cyan text-white px-8 py-3 rounded-2xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all font-semibold text-lg"
          >
            {showNewDealForm ? '✕ Cancel' : '+ Submit New Deal'}
          </button>
        </div>

        {/* New Deal Form */}
        {showNewDealForm && (
          <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 border border-gray-100">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Submit New Deal</h2>
            <form onSubmit={handleSubmitDeal} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Client Name *
                  </label>
                  <input
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-opclicks-cyan font-medium"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Deal Amount *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={dealAmount}
                    onChange={(e) => setDealAmount(e.target.value)}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-opclicks-cyan font-medium"
                    placeholder="5000.00"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Cash Collected *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={cashCollected}
                    onChange={(e) => setCashCollected(e.target.value)}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-opclicks-cyan font-medium"
                    placeholder="5000.00"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Commission (20%)
                  </label>
                  <div className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-gradient-to-r from-opclicks-green/10 to-opclicks-cyan/10 font-bold text-opclicks-teal text-lg">
                    {cashCollected ? `$${(Number(cashCollected) * 0.20).toFixed(2)}` : '$0.00'}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Notes (Optional)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-opclicks-cyan font-medium"
                  placeholder="Any additional information..."
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="bg-gradient-to-r from-opclicks-teal to-opclicks-cyan text-white px-8 py-3 rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all disabled:opacity-50 font-semibold"
              >
                {submitting ? 'Submitting...' : 'Submit Deal'}
              </button>
            </form>
          </div>
        )}

        {/* Deals Table */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="px-8 py-6 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-emerald-50">
            <h2 className="text-2xl font-bold text-gray-900">Your Deals</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Client</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Deal Amount</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Cash Collected</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Commission</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Submitted</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {deals.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-gray-500 font-medium">
                      No deals yet. Submit your first deal to get started! 🚀
                    </td>
                  </tr>
                ) : (
                  deals.map((deal) => (
                    <tr key={deal.id} className="hover:bg-gradient-to-r hover:from-emerald-50 hover:to-cyan-50 transition-all">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-semibold text-gray-900">{deal.client_name}</div>
                        {deal.notes && <div className="text-xs text-gray-500 font-medium">{deal.notes}</div>}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                        ${deal.deal_amount.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                        ${deal.cash_collected.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-opclicks-teal">
                        ${deal.commission.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full ${
                          deal.status === 'approved' ? 'bg-green-100 text-green-800' :
                          deal.status === 'paid' ? 'bg-blue-100 text-blue-800' :
                          deal.status === 'rejected' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {deal.status.toUpperCase()}
                        </span>
                        {deal.rejection_reason && (
                          <div className="text-xs text-red-600 mt-1 font-medium">{deal.rejection_reason}</div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 font-medium">
                        {format(new Date(deal.submitted_at), 'MMM d, yyyy')}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}