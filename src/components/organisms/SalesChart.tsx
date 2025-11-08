"use client";
import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";

type DataPoint = { month: string; sales: number; year: number };

type Props = {
  data: DataPoint[];
  chartType?: "bar" | "line" | "pie";
  threshold?: number;
};

const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#8dd1e1", "#a4de6c"];

export const SalesChart: React.FC<Props> = ({ data, chartType = "bar", threshold = 0 }) => {
  const filtered = data.filter((d) => d.sales >= threshold);

  if (chartType === "pie") {
    // Aggregate by month label for pie (simple example)
    const pieData = filtered.map((d) => ({ name: `${d.month} ${d.year}`, value: d.sales }));
    return (
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={100} label>
            {pieData.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={320}>
      {chartType === "line" ? (
        <BarChart data={filtered}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="sales" stroke="#8884d8" />
        </BarChart>
      ) : (
        <BarChart data={filtered}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="sales" fill="#8884d8" />
        </BarChart>
      )}
    </ResponsiveContainer>
  );
};

export default SalesChart;
