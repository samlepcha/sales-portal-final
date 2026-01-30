// GHL API integration utilities
const GHL_API_BASE = 'https://services.leadconnectorhq.com';
const API_KEY = process.env.NEXT_PUBLIC_GHL_API_KEY;
const LOCATION_ID = process.env.NEXT_PUBLIC_GHL_LOCATION_ID;

export interface GHLOpportunity {
  id: string;
  name: string;
  monetaryValue: number;
  status: string;
  pipelineId: string;
  pipelineStageId: string;
  assignedTo?: string;
  contactId: string;
  createdAt: string;
  updatedAt: string;
}

export interface GHLContact {
  id: string;
  name: string;
  email: string;
  phone: string;
}

/**
 * Fetch all opportunities from GHL
 */
export async function fetchGHLOpportunities(): Promise<GHLOpportunity[]> {
  try {
    const response = await fetch(
      `${GHL_API_BASE}/opportunities/search?location_id=${LOCATION_ID}&limit=100`,
      {
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
          'Version': '2021-07-28',
          'Content-Type': 'application/json'
        }
      }
    );

    if (!response.ok) {
      throw new Error(`GHL API error: ${response.status}`);
    }

    const data = await response.json();
    return data.opportunities || [];
  } catch (error) {
    console.error('Error fetching GHL opportunities:', error);
    return [];
  }
}

/**
 * Fetch a specific contact from GHL
 */
export async function fetchGHLContact(contactId: string): Promise<GHLContact | null> {
  try {
    const response = await fetch(
      `${GHL_API_BASE}/contacts/${contactId}`,
      {
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
          'Version': '2021-07-28',
          'Content-Type': 'application/json'
        }
      }
    );

    if (!response.ok) {
      throw new Error(`GHL API error: ${response.status}`);
    }

    const data = await response.json();
    return data.contact || null;
  } catch (error) {
    console.error('Error fetching GHL contact:', error);
    return null;
  }
}

/**
 * Create a new opportunity in GHL
 */
export async function createGHLOpportunity(opportunityData: {
  name: string;
  monetaryValue: number;
  pipelineId: string;
  pipelineStageId: string;
  contactId: string;
  assignedTo?: string;
}): Promise<GHLOpportunity | null> {
  try {
    const response = await fetch(
      `${GHL_API_BASE}/opportunities/`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
          'Version': '2021-07-28',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...opportunityData,
          locationId: LOCATION_ID
        })
      }
    );

    if (!response.ok) {
      throw new Error(`GHL API error: ${response.status}`);
    }

    const data = await response.json();
    return data.opportunity || null;
  } catch (error) {
    console.error('Error creating GHL opportunity:', error);
    return null;
  }
}

/**
 * Update an opportunity in GHL
 */
export async function updateGHLOpportunity(
  opportunityId: string,
  updates: Partial<GHLOpportunity>
): Promise<boolean> {
  try {
    const response = await fetch(
      `${GHL_API_BASE}/opportunities/${opportunityId}`,
      {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
          'Version': '2021-07-28',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(updates)
      }
    );

    return response.ok;
  } catch (error) {
    console.error('Error updating GHL opportunity:', error);
    return false;
  }
}

/**
 * Calculate commission (20% of cash collected)
 */
export function calculateCommission(cashCollected: number): number {
  return cashCollected * 0.20;
}
