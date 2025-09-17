// src/ai/flows/log-anomaly-detection.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow for detecting anomalies in server logs using AI.
 *
 * - analyzeLogs - A function that analyzes logs for anomalies and potential security threats.
 * - AnalyzeLogsInput - The input type for the analyzeLogs function.
 * - AnalyzeLogsOutput - The return type for the analyzeLogs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeLogsInputSchema = z.object({
  logs: z
    .string()
    .describe('The server logs to analyze.'),
});
export type AnalyzeLogsInput = z.infer<typeof AnalyzeLogsInputSchema>;

const AnalyzeLogsOutputSchema = z.object({
  summary: z
    .string()
    .describe('A human-readable summary of the anomalies and potential security threats found in the logs.'),
});
export type AnalyzeLogsOutput = z.infer<typeof AnalyzeLogsOutputSchema>;

export async function analyzeLogs(input: AnalyzeLogsInput): Promise<AnalyzeLogsOutput> {
  return analyzeLogsFlow(input);
}

const analyzeLogsPrompt = ai.definePrompt({
  name: 'analyzeLogsPrompt',
  input: {schema: AnalyzeLogsInputSchema},
  output: {schema: AnalyzeLogsOutputSchema},
  prompt: `You are a DevOps engineer specializing in analyzing server logs for anomalies and potential security threats.

You will analyze the provided server logs and provide a human-readable summary of any anomalies, potential security threats, or performance bottlenecks that you find.

Logs:
{{logs}}`,
});

const analyzeLogsFlow = ai.defineFlow(
  {
    name: 'analyzeLogsFlow',
    inputSchema: AnalyzeLogsInputSchema,
    outputSchema: AnalyzeLogsOutputSchema,
  },
  async input => {
    // In a real app, you would use the AI. For this static version, we return a fixed summary.
    if (input.logs) {
        return {
            summary: `Summary of Log Analysis:

1.  **High Memory Usage:** A warning was triggered for memory usage reaching 85%. This could indicate a memory leak or a need for resource optimization.

2.  **API Timeout:** An error occurred where a request to /api/data timed out. This suggests a potential performance bottleneck in the backend service handling that endpoint.

3.  **Security Alert:** A security event was logged. A user attempted to access an admin route and was appropriately blocked.

**Recommendations:**
- Investigate the memory usage warning.
- Profile the /api/data endpoint to identify the cause of the timeout.
- Review access logs to see if the attempt on the admin route was isolated.`
        }
    }
    
    const {output} = await analyzeLogsPrompt(input);
    return output!;
  }
);
