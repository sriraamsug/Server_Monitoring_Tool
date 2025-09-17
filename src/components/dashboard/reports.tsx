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
import { Skeleton } from '../ui/skeleton';

export function Reports() {
  const [date, setDate] = useState<DateRange | undefined>({
    from: new Date(new Date().setDate(new Date().getDate() - 7)),
    to: new Date(),
  });
  const [reportData, setReportData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function generateReport() {
    if (!date?.from || !date?.to) return;
    setLoading(true);
    setReportData(null);
    try {
      const from = date.from.toISOString();
      const to = date.to.toISOString();
      const res = await fetch(`/api/report?from=${from}&to=${to}`);
      const data = await res.json();
      setReportData(data);
    } catch (error) {
      console.error("Failed to generate report", error);
    } finally {
      setLoading(false);
    }
  }


  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Historical Data Analysis</CardTitle>
          <CardDescription>Generate reports based on historical server performance.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-4">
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
          <Button onClick={generateReport} disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Generate Report
          </Button>
        </CardContent>
      </Card>
      
      {loading && (
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-1/3" />
            <Skeleton className="h-4 w-1/2" />
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <Skeleton className="h-24" />
              <Skeleton className="h-24" />
              <Skeleton className="h-24" />
            </div>
            <Skeleton className="mt-4 h-16" />
          </CardContent>
        </Card>
      )}

      {reportData && (
        <Card>
          <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <div>
                <CardTitle>Performance Report</CardTitle>
                <CardDescription>
                    Summary for {date?.from && format(date.from, 'LLL dd, y')} - {date?.to && format(date.to, 'LLL dd, y')}
                </CardDescription>
            </div>
            <Button variant="outline" size="sm">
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
