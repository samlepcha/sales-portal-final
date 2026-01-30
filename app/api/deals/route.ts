import { NextRequest, NextResponse } from 'next/server';
import { dataStore } from '@/lib/dataStore';

// GET - Fetch deals for a rep
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const repId = searchParams.get('rep_id');

    if (!repId) {
      return NextResponse.json(
        { error: 'rep_id is required' },
        { status: 400 }
      );
    }

    const repDeals = dataStore.getDealsByRep(repId);
    const totalEarnings = dataStore.getRepEarnings(repId);

    return NextResponse.json({
      deals: repDeals,
      totalEarnings,
    });
  } catch (error) {
    console.error('Error fetching deals:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST - Create a new deal
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      rep_id,
      rep_name,
      client_name,
      deal_amount,
      cash_collected,
      commission,
      notes,
    } = body;

    // Validate required fields
    if (!rep_id || !rep_name || !client_name || !deal_amount || !cash_collected) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Create new deal using data store
    const newDeal = dataStore.addDeal({
      rep_id,
      rep_name,
      client_name,
      deal_amount: Number(deal_amount),
      cash_collected: Number(cash_collected),
      commission: Number(commission),
      status: 'pending',
      notes: notes || '',
    });

    return NextResponse.json({
      deal: newDeal,
      message: 'Deal submitted successfully',
    });
  } catch (error) {
    console.error('Error creating deal:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
