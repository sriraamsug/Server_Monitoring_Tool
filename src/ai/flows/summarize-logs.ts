// Summarize Logs
'use server';

/**
 * @fileOverview A log summarization AI agent.
 *
 * - summarizeLogs - A function that handles the log summarization process.
 * - SummarizeLogsInput - The input type for the summarizeLogs function.
 * - SummarizeLogsOutput - The return type for the summarizeLogs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeLogsInputSchema = z.object({
  logs: z
    .string()
    .describe('The raw server logs to be analyzed.'),
});
export type SummarizeLogsInput = z.infer<typeof SummarizeLogsInputSchema>;

const SummarizeLogsOutputSchema = z.object({
  summary: z.string().describe('A human-readable summary of the server logs, highlighting key events and potential issues.'),
});
export type SummarizeLogsOutput = z.infer<typeof SummarizeLogsOutputSchema>;

export async function summarizeLogs(input: SummarizeLogsInput): Promise<SummarizeLogsOutput> {
  return summarizeLogsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeLogsPrompt',
  input: {schema: SummarizeLogsInputSchema},
  output: {schema: SummarizeLogsOutputSchema},
  prompt: `You are an expert system administrator specializing in analyzing server logs.  You will generate a human-readable summary of the server logs, highlighting key events and potential issues.  Focus on anomalies, potential security threats, or performance bottlenecks.

Raw Logs:
{{{logs}}}`,
});

const summarizeLogsFlow = ai.defineFlow(
  {
    name: 'summarizeLogsFlow',
    inputSchema: SummarizeLogsInputSchema,
    outputSchema: SummarizeLogsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
