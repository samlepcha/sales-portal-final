// Shared in-memory data store for demo
// In production, this would be replaced with Supabase or another database

export interface Deal {
  id: string;
  rep_id: string;
  rep_name: string;
  client_name: string;
  deal_amount: number;
  cash_collected: number;
  commission: number;
  status: 'pending' | 'approved' | 'rejected' | 'paid';
  notes?: string;
  ghl_opportunity_id?: string;
  submitted_at: string;
  approved_at?: string;
  approved_by?: string;
  rejection_reason?: string;
}

// Initial demo data
const initialDeals: Deal[] = [
  {
    id: '1',
    rep_id: '1',
    rep_name: 'Sales Rep Demo',
    client_name: 'Acme Corp',
    deal_amount: 10000,
    cash_collected: 10000,
    commission: 2000,
    status: 'approved',
    notes: 'Initial onboarding package',
    submitted_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    approved_at: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    rep_id: '1',
    rep_name: 'Sales Rep Demo',
    client_name: 'TechStart Inc',
    deal_amount: 5000,
    cash_collected: 5000,
    commission: 1000,
    status: 'paid',
    notes: 'Quick close',
    submitted_at: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    approved_at: new Date(Date.now() - 13 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    rep_id: '1',
    rep_name: 'Sales Rep Demo',
    client_name: 'Beta Solutions',
    deal_amount: 7500,
    cash_collected: 7500,
    commission: 1500,
    status: 'pending',
    notes: 'Needs manager approval',
    submitted_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

let deals: Deal[] = [...initialDeals];

export const dataStore = {
  // Get all deals
  getAllDeals: () => deals,

  // Get deals by rep
  getDealsByRep: (repId: string) => deals.filter((d) => d.rep_id === repId),

  // Get pending deals
  getPendingDeals: () => deals.filter((d) => d.status === 'pending'),

  // Add a new deal
  addDeal: (deal: Omit<Deal, 'id' | 'submitted_at'>) => {
    const newDeal: Deal = {
      ...deal,
      id: (deals.length + 1).toString(),
      submitted_at: new Date().toISOString(),
    };
    deals.push(newDeal);
    return newDeal;
  },

  // Update a deal
  updateDeal: (dealId: string, updates: Partial<Deal>) => {
    const index = deals.findIndex((d) => d.id === dealId);
    if (index !== -1) {
      deals[index] = { ...deals[index], ...updates };
      return deals[index];
    }
    return null;
  },

  // Get a single deal
  getDeal: (dealId: string) => deals.find((d) => d.id === dealId),

  // Calculate total earnings for a rep
  getRepEarnings: (repId: string) => {
    return deals
      .filter((d) => d.rep_id === repId && (d.status === 'approved' || d.status === 'paid'))
      .reduce((sum, d) => sum + d.commission, 0);
  },
};
