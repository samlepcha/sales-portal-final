import { NextRequest, NextResponse } from 'next/server';
import { dataStore } from '@/lib/dataStore';

// GET - Fetch all deals (admin only)
export async function GET(request: NextRequest) {
  try {
    // In production, verify admin token here
    
    const pending = dataStore.getPendingDeals();
    const all = dataStore.getAllDeals();

    return NextResponse.json({
      pending,
      all,
    });
  } catch (error) {
    console.error('Error fetching admin deals:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PUT - Update deal status (approve/reject/mark as paid)
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { deal_id, status, admin_id, rejection_reason } = body;

    if (!deal_id || !status || !admin_id) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const updates: any = {
      status,
      approved_by: admin_id,
      approved_at: new Date().toISOString(),
    };

    if (rejection_reason) {
      updates.rejection_reason = rejection_reason;
    }

    const updatedDeal = dataStore.updateDeal(deal_id, updates);

    if (!updatedDeal) {
      return NextResponse.json(
        { error: 'Deal not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      deal: updatedDeal,
      message: `Deal ${status} successfully`,
    });
  } catch (error) {
    console.error('Error updating deal:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
