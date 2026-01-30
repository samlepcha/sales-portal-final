import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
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

export interface SalesRep {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  is_admin: boolean;
  created_at: string;
}

/**
 * Create the necessary database tables
 * Run this once to set up your Supabase database
 */
export const DATABASE_SCHEMA = `
-- Sales Reps table
CREATE TABLE IF NOT EXISTS sales_reps (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  is_admin BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Deals table
CREATE TABLE IF NOT EXISTS deals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  rep_id UUID REFERENCES sales_reps(id) ON DELETE CASCADE,
  rep_name TEXT NOT NULL,
  client_name TEXT NOT NULL,
  deal_amount DECIMAL(10, 2) NOT NULL,
  cash_collected DECIMAL(10, 2) NOT NULL DEFAULT 0,
  commission DECIMAL(10, 2) NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('pending', 'approved', 'rejected', 'paid')),
  notes TEXT,
  ghl_opportunity_id TEXT,
  submitted_at TIMESTAMP DEFAULT NOW(),
  approved_at TIMESTAMP,
  approved_by UUID REFERENCES sales_reps(id),
  rejection_reason TEXT
);

-- Enable Row Level Security
ALTER TABLE sales_reps ENABLE ROW LEVEL SECURITY;
ALTER TABLE deals ENABLE ROW LEVEL SECURITY;

-- Policies for sales_reps
CREATE POLICY "Reps can view their own data" ON sales_reps
  FOR SELECT USING (auth.uid()::text = id::text OR is_admin = true);

-- Policies for deals
CREATE POLICY "Reps can view their own deals" ON deals
  FOR SELECT USING (rep_id::text = auth.uid()::text);

CREATE POLICY "Admins can view all deals" ON deals
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM sales_reps WHERE id::text = auth.uid()::text AND is_admin = true)
  );

CREATE POLICY "Reps can insert their own deals" ON deals
  FOR INSERT WITH CHECK (rep_id::text = auth.uid()::text);

CREATE POLICY "Admins can update deals" ON deals
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM sales_reps WHERE id::text = auth.uid()::text AND is_admin = true)
  );
`;

// Helper functions
export async function createDeal(deal: Omit<Deal, 'id' | 'submitted_at'>) {
  const { data, error } = await supabase
    .from('deals')
    .insert([deal])
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

export async function getDealsByRep(repId: string) {
  const { data, error } = await supabase
    .from('deals')
    .select('*')
    .eq('rep_id', repId)
    .order('submitted_at', { ascending: false });
  
  if (error) throw error;
  return data;
}

export async function getAllPendingDeals() {
  const { data, error } = await supabase
    .from('deals')
    .select('*')
    .eq('status', 'pending')
    .order('submitted_at', { ascending: true });
  
  if (error) throw error;
  return data;
}

export async function updateDealStatus(
  dealId: string,
  status: Deal['status'],
  adminId: string,
  rejectionReason?: string
) {
  const updates: any = {
    status,
    approved_by: adminId,
    approved_at: new Date().toISOString()
  };
  
  if (rejectionReason) {
    updates.rejection_reason = rejectionReason;
  }
  
  const { data, error } = await supabase
    .from('deals')
    .update(updates)
    .eq('id', dealId)
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

export async function getRepEarnings(repId: string) {
  const { data, error } = await supabase
    .from('deals')
    .select('commission, status')
    .eq('rep_id', repId)
    .in('status', ['approved', 'paid']);
  
  if (error) throw error;
  
  const totalEarnings = data.reduce((sum, deal) => sum + Number(deal.commission), 0);
  return totalEarnings;
}
