'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarIcon, Download } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { type DateRange } from 'react-day-picker';

export function Reports() {
  const [date, setDate] = useState<DateRange | undefined>({
    from: new Date(new Date().setDate(new Date().getDate() - 7)),
    to: new Date(),
  });
  const [reportGenerated, setReportGenerated] = useState(false);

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
          <Button onClick={() => setReportGenerated(true)}>Generate Report</Button>
        </CardContent>
      </Card>
      
      {reportGenerated && (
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
                    <p className="text-2xl font-bold">38.5%</p>
                </div>
                 <div className="p-4 bg-accent/30 rounded-lg">
                    <h4 className="text-sm font-medium text-muted-foreground">Peak Memory Usage</h4>
                    <p className="text-2xl font-bold">72.1%</p>
                </div>
                 <div className="p-4 bg-accent/30 rounded-lg">
                    <h4 className="text-sm font-medium text-muted-foreground">Total Downtime</h4>
                    <p className="text-2xl font-bold">2m 15s</p>
                </div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Overall server performance was stable during the selected period. A CPU spike was observed on {format(new Date(new Date().setDate(new Date().getDate() - 3)), 'LLL dd')} at 14:30. Recommend investigating associated processes.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
