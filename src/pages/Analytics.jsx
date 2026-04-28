import { ChartCard } from "../components/dashboard/ChartCard";
import { Eye, MousePointer, Users, Clock } from "lucide-react";
import { StatCard } from "../components/dashboard/StatCard";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const trafficData = [
  { id: "traffic-1", date: "Apr 1", visitors: 2400, pageViews: 4200, bounceRate: 42 },
  { id: "traffic-2", date: "Apr 3", visitors: 2800, pageViews: 4800, bounceRate: 38 },
  { id: "traffic-3", date: "Apr 5", visitors: 3200, pageViews: 5600, bounceRate: 35 },
  { id: "traffic-4", date: "Apr 7", visitors: 2900, pageViews: 5200, bounceRate: 40 },
  { id: "traffic-5", date: "Apr 9", visitors: 3600, pageViews: 6400, bounceRate: 32 },
  { id: "traffic-6", date: "Apr 11", visitors: 4100, pageViews: 7200, bounceRate: 28 },
];

const deviceData = [
  { id: "device-1", device: "Desktop", sessions: 12450, percentage: 45 },
  { id: "device-2", device: "Mobile", sessions: 10200, percentage: 37 },
  { id: "device-3", device: "Tablet", sessions: 4980, percentage: 18 },
];

const sourceData = [
  { id: "source-1", source: "Organic Search", users: 8450 },
  { id: "source-2", source: "Direct", users: 5230 },
  { id: "source-3", source: "Social Media", users: 4180 },
  { id: "source-4", source: "Referral", users: 2840 },
  { id: "source-5", source: "Email", users: 1920 },
];

export function Analytics() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Visitors"
          value="18,495"
          change="+15.3% from last week"
          changeType="positive"
          icon={Users}
        />
        <StatCard
          title="Page Views"
          value="33,400"
          change="+18.2% from last week"
          changeType="positive"
          icon={Eye}
        />
        <StatCard
          title="Avg. Session"
          value="4m 32s"
          change="+5.1% from last week"
          changeType="positive"
          icon={Clock}
        />
        <StatCard
          title="Click Rate"
          value="12.8%"
          change="-1.2% from last week"
          changeType="negative"
          icon={MousePointer}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard
          title="Traffic by Device"
          description="Session distribution across devices"
        >
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={deviceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis
                dataKey="device"
                stroke="hsl(var(--muted-foreground))"
                tick={{ fill: "hsl(var(--muted-foreground))" }}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                tick={{ fill: "hsl(var(--muted-foreground))" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--popover))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Bar
                dataKey="sessions"
                fill="hsl(var(--chart-3))"
                radius={[8, 8, 0, 0]}
                name="Sessions"
                isAnimationActive={true}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Traffic Sources"
          description="Where your visitors are coming from"
        >
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={sourceData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
              <XAxis
                type="number"
                stroke="hsl(var(--muted-foreground))"
                tick={{ fill: "hsl(var(--muted-foreground))" }}
              />
              <YAxis
                dataKey="source"
                type="category"
                stroke="hsl(var(--muted-foreground))"
                width={120}
                tick={{ fill: "hsl(var(--muted-foreground))" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--popover))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Bar
                dataKey="users"
                fill="hsl(var(--chart-4))"
                radius={[0, 8, 8, 0]}
                name="Users"
                isAnimationActive={true}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}