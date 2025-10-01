import { NextResponse } from 'next/server';

export async function GET(request) {
  const token = request.headers.get('x-auth-user-token');
  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  
  const userData = { role: 'owner', accessLevel: 'full', status: 'active' };
  return NextResponse.json(userData);
}