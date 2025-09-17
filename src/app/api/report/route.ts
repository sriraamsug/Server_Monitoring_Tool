import { NextResponse } from 'next/server';
import { format } from 'date-fns';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const from = searchParams.get('from');
  const to = searchParams.get('to');
  
  // In a real application, you would use the date range to fetch data 
  // from your backend and generate a real report.
  const reportData = {
    avgCpuUsage: '38.5%',
    peakMemoryUsage: '72.1%',
    totalDowntime: '2m 15s',
    summary: `Overall server performance was stable during the selected period. A CPU spike was observed on ${format(new Date(new Date().setDate(new Date().getDate() - 3)), 'LLL dd')} at 14:30. Recommend investigating associated processes.`
  };
    
  return NextResponse.json(reportData);
}
