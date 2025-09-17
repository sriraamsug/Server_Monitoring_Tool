'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Cpu, Database, MemoryStick, Server } from 'lucide-react';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from "@/components/ui/chart"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const uptimeData = { value: '99.98%', change: '+0.02%' };
const cpuData = { value: '42%', change: '-5%' };
const memoryData = { value: '64%', change: '+2%' };
const diskData = { value: '78%', change: '+1%' };

const chartData = [
  { time: '20:00', cpu: 22, memory: 45, disk: 50 },
  { time: '20:05', cpu: 25, memory: 48, disk: 51 },
  { time: '20:10', cpu: 30, memory: 50, disk: 51 },
  { time: '20:15', cpu: 28, memory: 52, disk: 52 },
  { time: '20:20', cpu: 35, memory: 55, disk: 53 },
  { time: '20:25', cpu: 42, memory: 64, disk: 55 },
  { time: '20:30', cpu: 38, memory: 60, disk: 56 },
];

const chartConfig = {
  cpu: {
    label: "CPU",
    color: "hsl(var(--chart-1))",
  },
  memory: {
    label: "Memory",
    color: "hsl(var(--chart-2))",
  },
  disk: {
    label: "Disk I/O",
    color: "hsl(var(--chart-3))",
  },
} satisfies ChartConfig;

function StatCard({ title, value, change, icon: Icon }: { title: string; value: string; change: string; icon: React.ElementType }) {
  const isPositive = change.startsWith('+');
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className={`text-xs ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
          {change} from last hour
        </p>
      </CardContent>
    </Card>
  );
}

export function Overview() {
  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Uptime" value={uptimeData.value} change={uptimeData.change} icon={Server} />
        <StatCard title="CPU Usage" value={cpuData.value} change={cpuData.change} icon={Cpu} />
        <StatCard title="Memory Usage" value={memoryData.value} change={memoryData.change} icon={MemoryStick} />
        <StatCard title="Disk Usage" value={diskData.value} change={diskData.change} icon={Database} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Resource Utilization (Last 30 Mins)</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[250px] w-full">
              <ResponsiveContainer>
                <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border) / 0.5)" />
                  <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} />
                  <Tooltip
                    cursor={{ stroke: 'hsl(var(--accent))', strokeWidth: 2, strokeDasharray: '3 3' }}
                    content={<ChartTooltipContent indicator="dot" />}
                  />
                  <Line dataKey="cpu" type="monotone" stroke="hsl(var(--chart-1))" strokeWidth={2} dot={false} />
                  <Line dataKey="memory" type="monotone" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Disk I/O (Last 30 Mins)</CardTitle>
          </CardHeader>
          <CardContent>
             <ChartContainer config={chartConfig} className="h-[250px] w-full">
              <ResponsiveContainer>
                <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border) / 0.5)" />
                  <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value} MB/s`} />
                   <Tooltip
                    cursor={{ stroke: 'hsl(var(--accent))', strokeWidth: 2, strokeDasharray: '3 3' }}
                    content={<ChartTooltipContent indicator="dot" />}
                  />
                  <Line dataKey="disk" type="monotone" stroke="hsl(var(--chart-3))" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
