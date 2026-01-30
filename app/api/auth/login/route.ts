import { NextRequest, NextResponse } from 'next/server';

// Demo users (in production, this would be in a database with hashed passwords)
const DEMO_USERS = [
  {
    id: '1',
    name: 'Sales Rep Demo',
    email: 'rep@demo.com',
    password: 'demo123',
    is_admin: false,
  },
  {
    id: '2',
    name: 'Admin User',
    email: 'admin@demo.com',
    password: 'admin123',
    is_admin: true,
  },
  {
    id: '3',
    name: 'Jane Smith',
    email: 'jane@demo.com',
    password: 'demo123',
    is_admin: false,
  },
  {
    id: '4',
    name: 'Mike Johnson',
    email: 'mike@demo.com',
    password: 'demo123',
    is_admin: false,
  },
];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Find user
    const user = DEMO_USERS.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Return user data (without password)
    const { password: _, ...userWithoutPassword } = user;
    
    return NextResponse.json({
      user: userWithoutPassword,
      message: 'Login successful',
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
