'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarIcon, Download, Loader2 } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { type DateRange } from 'react-day-picker';

const staticReportData = {
    avgCpuUsage: '38.5%',
    peakMemoryUsage: '72.1%',
    totalDowntime: '2m 15s',
    summary: `Overall server performance was stable during the selected period. A CPU spike was observed. Recommend investigating associated processes.`
};

export function Reports() {
  const [date, setDate] = useState<DateRange | undefined>({
    from: new Date(new Date().setDate(new Date().getDate() - 7)),
    to: new Date(),
  });
  const [reportData, setReportData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  function generateReport() {
    if (!date?.from || !date?.to) return;
    setLoading(true);
    setReportData(null);
    // In a real app, this would make a network request to your backend.
    // We are using a timeout to simulate a network call.
    setTimeout(() => {
        setReportData(staticReportData);
        setLoading(false);
    }, 1000);
  }


  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Historical Data Analysis</CardTitle>
          <CardDescription>Generate reports based on historical server performance.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={'outline'}
                className={cn(
                  'w-full sm:w-[300px] justify-start text-left font-normal',
                  !date && 'text-muted-foreground'
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date?.from ? (
                  date.to ? (
                    <>
                      {format(date.from, 'LLL dd, y')} - {format(date.to, 'LLL dd, y')}
                    </>
                  ) : (
                    format(date.from, 'LLL dd, y')
                  )
                ) : (
                  <span>Pick a date range</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                initialFocus
                mode="range"
                defaultMonth={date?.from}
                selected={date}
                onSelect={setDate}
                numberOfMonths={2}
              />
            </PopoverContent>
          </Popover>
          <Button onClick={generateReport} disabled={loading} className="w-full sm:w-auto">
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Generate Report
          </Button>
        </CardContent>
      </Card>
      
      {loading && (
        <div className="flex items-center justify-center p-8">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      )}

      {reportData && (
        <Card>
          <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
                <CardTitle>Performance Report</CardTitle>
                <CardDescription>
                    Summary for {date?.from && format(date.from, 'LLL dd, y')} - {date?.to && format(date.to, 'LLL dd, y')}
                </CardDescription>
            </div>
            <Button variant="outline" size="sm" className="w-full sm:w-auto">
                <Download className="mr-2 h-4 w-4" />
                Download PDF
            </Button>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
                <div className="p-4 bg-accent/30 rounded-lg">
                    <h4 className="text-sm font-medium text-muted-foreground">Average CPU Usage</h4>
                    <p className="text-2xl font-bold">{reportData.avgCpuUsage}</p>
                </div>
                 <div className="p-4 bg-accent/30 rounded-lg">
                    <h4 className="text-sm font-medium text-muted-foreground">Peak Memory Usage</h4>
                    <p className="text-2xl font-bold">{reportData.peakMemoryUsage}</p>
                </div>
                 <div className="p-4 bg-accent/30 rounded-lg">
                    <h4 className="text-sm font-medium text-muted-foreground">Total Downtime</h4>
                    <p className="text-2xl font-bold">{reportData.totalDowntime}</p>
                </div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              {reportData.summary}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
