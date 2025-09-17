'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Loader2 } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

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

const staticAnalysis = `Summary of Log Analysis:

1.  **High Memory Usage:** A warning was triggered at 10:01:23 for memory usage reaching 85%. This could indicate a memory leak or a need for resource optimization.

2.  **API Timeout:** An error occurred at 10:03:00 where a request to /api/data timed out. This suggests a potential performance bottleneck in the backend service handling that endpoint.

3.  **Security Alert:** A security event was logged at 10:03:06. User 'guest' attempted to access the /admin route and was appropriately blocked. This indicates that security measures are in place and working, but login attempt patterns should be monitored.

4.  **High CPU Load:** A warning for a high CPU load average of 4.5 was noted at 10:04:30. This, combined with the memory warning, suggests the server might be under-provisioned for its current workload.

**Recommendations:**
- Investigate the memory usage warning to rule out a memory leak.
- Profile the /api/data endpoint to identify the cause of the timeout.
- Review access logs to see if the attempt on /admin was isolated or part of a larger pattern.`;


export function LogAnalyzer() {
  const [logs, setLogs] = useState('');
  const [analysis, setAnalysis] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  function handleAnalyze() {
    if (!logs) return;
    setIsLoading(true);
    setAnalysis('');
    // In a real app, this would make a network request to your backend.
    // We are using a timeout to simulate a network call.
    setTimeout(() => {
      setAnalysis(staticAnalysis);
      setIsLoading(false);
    }, 1000);
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Log Analysis Tool</CardTitle>
          <CardDescription>Paste server logs below to get a static analysis.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Textarea
              placeholder={placeholderLogs}
              className="h-80 sm:h-96 resize-none font-mono text-xs"
              value={logs}
              onChange={(e) => setLogs(e.target.value)}
            />
            <Button onClick={handleAnalyze} disabled={isLoading || !logs} className="w-full sm:w-auto">
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Analyze Logs
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Analysis Summary</CardTitle>
          <CardDescription>A summary of anomalies, threats, and bottlenecks.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="flex items-center justify-center h-80 sm:h-96">
              <div className="flex flex-col items-center gap-2">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                <p className="text-muted-foreground">Analyzing your logs...</p>
              </div>
            </div>
          )}
          {!isLoading && !analysis && (
            <div className="flex items-center justify-center h-80 sm:h-96 border-2 border-dashed border-muted rounded-lg">
              <p className="text-center text-muted-foreground px-4">Analysis will appear here.</p>
            </div>
          )}
          {analysis && (
            <ScrollArea className="h-80 sm:h-96 rounded-md border p-4">
              <p className="text-sm text-foreground whitespace-pre-wrap">{analysis}</p>
            </ScrollArea>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
