import { NextResponse } from 'next/server';

export async function GET() {
    // This is mock data. In a real application, you would fetch this from your Python backend.
    const alertsData = [
        { metric: 'CPU Usage', condition: '> 90% for 5m', severity: 'critical' },
        { metric: 'Memory Usage', condition: '> 85% for 10m', severity: 'high' },
        { metric: 'Disk Space', condition: '< 10% free', severity: 'critical' },
        { metric: 'Server Response Time', condition: '> 2s for 1m', severity: 'warning' },
    ];
    
  return NextResponse.json(alertsData);
}
