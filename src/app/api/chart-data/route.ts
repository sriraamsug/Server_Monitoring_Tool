import { NextResponse } from 'next/server';

export async function GET() {
  // This is mock data. In a real application, you would fetch this from your Python backend.
  const data = [
    { time: '20:00', cpu: 22, memory: 45, disk: 50 },
    { time: '20:05', cpu: 25, memory: 48, disk: 51 },
    { time: '20:10', cpu: 30, memory: 50, disk: 51 },
    { time: '20:15', cpu: 28, memory: 52, disk: 52 },
    { time: '20:20', cpu: 35, memory: 55, disk: 53 },
    { time: '20:25', cpu: 42, memory: 64, disk: 55 },
    { time: '20:30', cpu: 38, memory: 60, disk: 56 },
  ];

  return NextResponse.json(data);
}
