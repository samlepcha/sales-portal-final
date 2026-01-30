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
  rep_name: string;
  client_name: string;
  deal_amount: number;
  cash_collected: number;
  commission: number;
  status: string;
  submitted_at: string;
  notes?: string;
  rejection_reason?: string;
}

export default function AdminPage() {
  const [user, setUser] = useState<User | null>(null);
  const [pendingDeals, setPendingDeals] = useState<Deal[]>([]);
  const [allDeals, setAllDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'pending' | 'all'>('pending');
  const router = useRouter();

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      router.push('/');
      return;
    }

    const userData = JSON.parse(userStr);
    if (!userData.is_admin) {
      router.push('/dashboard');
      return;
    }

    setUser(userData);
    loadDeals();
  }, [router]);

  const loadDeals = async () => {
    try {
      const response = await fetch('/api/admin/deals');
      const data = await response.json();
      setPendingDeals(data.pending || []);
      setAllDeals(data.all || []);
    } catch (error) {
      console.error('Error loading deals:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (dealId: string) => {
    if (!confirm('Approve this deal?')) return;

    try {
      const response = await fetch('/api/admin/deals', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          deal_id: dealId,
          status: 'approved',
          admin_id: user!.id,
        }),
      });

      if (!response.ok) throw new Error('Failed to approve deal');
      await loadDeals();
      alert('Deal approved successfully!');
    } catch (error) {
      alert('Error approving deal. Please try again.');
    }
  };

  const handleReject = async (dealId: string) => {
    const reason = prompt('Reason for rejection (optional):');
    if (reason === null) return;

    try {
      const response = await fetch('/api/admin/deals', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          deal_id: dealId,
          status: 'rejected',
          admin_id: user!.id,
          rejection_reason: reason || 'No reason provided',
        }),
      });

      if (!response.ok) throw new Error('Failed to reject deal');
      await loadDeals();
      alert('Deal rejected.');
    } catch (error) {
      alert('Error rejecting deal. Please try again.');
    }
  };

  const handleMarkPaid = async (dealId: string) => {
    if (!confirm('Mark this deal as paid?')) return;

    try {
      const response = await fetch('/api/admin/deals', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          deal_id: dealId,
          status: 'paid',
          admin_id: user!.id,
        }),
      });

      if (!response.ok) throw new Error('Failed to mark deal as paid');
      await loadDeals();
      alert('Deal marked as paid!');
    } catch (error) {
      alert('Error updating deal. Please try again.');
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

  const totalPendingCommission = pendingDeals.reduce((sum, d) => sum + d.commission, 0);
  const totalApprovedCommission = allDeals.filter(d => d.status === 'approved').reduce((sum, d) => sum + d.commission, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-emerald-50 to-cyan-50">
      {/* Header */}
      <header className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <img src="/logo.png" alt="OpClicks" className="h-10 w-10" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-sm text-gray-600 font-medium">Manage sales commissions</p>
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
              <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-2xl p-3 shadow-md">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div className="text-sm font-semibold text-gray-500 mb-1">Pending Approval</div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {pendingDeals.length}
            </div>
            <div className="text-xs text-gray-500 font-medium">
              ${totalPendingCommission.toFixed(2)} in commissions
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="bg-gradient-to-br from-green-400 to-green-500 rounded-2xl p-3 shadow-md">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div className="text-sm font-semibold text-gray-500 mb-1">Approved (Unpaid)</div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              ${totalApprovedCommission.toFixed(2)}
            </div>
            <div className="text-xs text-gray-500 font-medium">Ready for payout</div>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="bg-gradient-to-br from-blue-400 to-blue-500 rounded-2xl p-3 shadow-md">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
            </div>
            <div className="text-sm font-semibold text-gray-500 mb-1">Total Deals</div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {allDeals.length}
            </div>
            <div className="text-xs text-gray-500 font-medium">All statuses</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6 bg-white rounded-2xl shadow-md p-2 inline-flex">
          <button
            onClick={() => setActiveTab('pending')}
            className={`${
              activeTab === 'pending'
                ? 'bg-gradient-to-r from-opclicks-green to-opclicks-cyan text-white shadow-md'
                : 'text-gray-600 hover:text-gray-900'
            } px-6 py-3 rounded-xl font-semibold text-sm transition-all`}
          >
            Pending Approval ({pendingDeals.length})
          </button>
          <button
            onClick={() => setActiveTab('all')}
            className={`${
              activeTab === 'all'
                ? 'bg-gradient-to-r from-opclicks-green to-opclicks-cyan text-white shadow-md'
                : 'text-gray-600 hover:text-gray-900'
            } px-6 py-3 rounded-xl font-semibold text-sm transition-all ml-2`}
          >
            All Deals ({allDeals.length})
          </button>
        </div>

        {/* Deals Table */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="px-8 py-6 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-emerald-50">
            <h2 className="text-2xl font-bold text-gray-900">
              {activeTab === 'pending' ? 'Pending Deals' : 'All Deals'}
            </h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Rep</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Client</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Deal Amount</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Cash Collected</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Commission</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Submitted</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {(activeTab === 'pending' ? pendingDeals : allDeals).length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-6 py-12 text-center text-gray-500 font-medium">
                      {activeTab === 'pending' ? 'No pending deals' : 'No deals found'}
                    </td>
                  </tr>
                ) : (
                  (activeTab === 'pending' ? pendingDeals : allDeals).map((deal) => (
                    <tr key={deal.id} className="hover:bg-gradient-to-r hover:from-emerald-50 hover:to-cyan-50 transition-all">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-semibold text-gray-900">{deal.rep_name}</div>
                      </td>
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
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 font-medium">
                        {format(new Date(deal.submitted_at), 'MMM d, yyyy')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        {deal.status === 'pending' && (
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleApprove(deal.id)}
                              className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-lg hover:shadow-md transition font-semibold text-xs"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleReject(deal.id)}
                              className="bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-lg hover:shadow-md transition font-semibold text-xs"
                            >
                              Reject
                            </button>
                          </div>
                        )}
                        {deal.status === 'approved' && (
                          <button
                            onClick={() => handleMarkPaid(deal.id)}
                            className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-lg hover:shadow-md transition font-semibold text-xs"
                          >
                            Mark Paid
                          </button>
                        )}
                        {deal.status === 'rejected' && (
                          <span className="text-gray-500 text-xs font-medium">
                            {deal.rejection_reason}
                          </span>
                        )}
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