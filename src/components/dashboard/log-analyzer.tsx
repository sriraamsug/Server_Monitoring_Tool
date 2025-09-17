'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { analyzeLogs } from '@/ai/flows/log-anomaly-detection';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

const logSchema = z.object({
  logs: z.string().min(50, 'Please enter at least 50 characters of logs to analyze.'),
});

const placeholderLogs = `[2024-08-15 10:00:01] INFO: Server startup sequence initiated.
[2024-08-15 10:00:05] INFO: Database connection successful.
[2024-08-15 10:01:23] WARN: High memory usage detected: 85%.
[2024-08-15 10:02:10] INFO: User 'admin' logged in from 192.168.1.10.
[2024-08-15 10:03:00] ERROR: Failed to process request for /api/data. Timeout exceeded.
[2024-08-15 10:03:05] INFO: User 'guest' attempted to access /admin.
[2024-08-15 10:03:06] SECURITY: Unauthorized access attempt blocked for user 'guest' on /admin.
[2024-08-15 10:04:30] WARN: CPU load average high: 4.5.
...
`;

export function LogAnalyzer() {
  const [analysis, setAnalysis] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof logSchema>>({
    resolver: zodResolver(logSchema),
    defaultValues: {
      logs: '',
    },
  });

  async function onSubmit(data: z.infer<typeof logSchema>) {
    setIsLoading(true);
    setAnalysis('');
    try {
      const result = await analyzeLogs({ logs: data.logs });
      setAnalysis(result.summary);
    } catch (error) {
      console.error('Log analysis failed:', error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: 'Could not analyze logs. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Log Analysis Tool</CardTitle>
          <CardDescription>Paste server logs below to get an AI-powered analysis.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="logs"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="sr-only">Server Logs</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={placeholderLogs}
                        className="h-96 resize-none font-mono text-xs"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                Analyze Logs
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Analysis Summary</CardTitle>
          <CardDescription>A summary of anomalies, threats, and bottlenecks.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="flex items-center justify-center h-96">
              <div className="flex flex-col items-center gap-2">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                <p className="text-muted-foreground">Analyzing your logs...</p>
              </div>
            </div>
          )}
          {!isLoading && !analysis && (
            <div className="flex items-center justify-center h-96 border-2 border-dashed border-muted rounded-lg">
              <p className="text-muted-foreground">Analysis will appear here.</p>
            </div>
          )}
          {analysis && (
            <ScrollArea className="h-96 rounded-md border p-4">
              <p className="text-sm text-foreground whitespace-pre-wrap">{analysis}</p>
            </ScrollArea>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
