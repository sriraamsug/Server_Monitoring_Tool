import { NextResponse } from 'next/server';

export async function GET() {
  // This is mock data. In a real application, you would fetch this from your Python backend.
  const data = {
    uptime: { value: '99.98%', change: '+0.02%' },
    cpu: { value: '42%', change: '-5%' },
    memory: { value: '64%', change: '+2%' },
    disk: { value: '78%', change: '+1%' },
  };

  return NextResponse.json(data);
}
