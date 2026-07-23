"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { day: "Mon", ai: 5 },
  { day: "Tue", ai: 8 },
  { day: "Wed", ai: 12 },
  { day: "Thu", ai: 9 },
  { day: "Fri", ai: 15 },
  { day: "Sat", ai: 20 },
  { day: "Sun", ai: 14 },
];

export default function AnalyticsChart() {
  return (
    <div className="mt-10 h-80 w-full">
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid stroke="#222" />

          <XAxis dataKey="day" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="ai"
            stroke="#3b82f6"
            strokeWidth={4}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}