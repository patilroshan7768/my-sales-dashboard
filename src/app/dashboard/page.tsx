"use client";

import React, { useMemo, useState } from "react";
import salesData from "@/data/salesData.json";
import DashboardTemplate from "@/components/templates/DashboardTemplate";
import dynamic from "next/dynamic";
import ChartControls from "@/components/molecules/ChartControls";

const SalesChart = dynamic(() => import("@/components/organisms/SalesChart"), { ssr: false });

export default function DashboardPage() {
  const [selectedYear, setSelectedYear] = useState<number>(2024);
  const [chartType, setChartType] = useState<"bar" | "line" | "pie">("bar");
  const [threshold, setThreshold] = useState<number>(0);

  const years = useMemo(() => Array.from(new Set((salesData as any[]).map((r) => r.year))).sort(), []);

  const filtered = useMemo(
    () => (salesData as any[]).filter((r) => r.year === selectedYear),
    [selectedYear]
  );

  return (
    <DashboardTemplate>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-semibold">Sales Dashboard</h1>
          <div className="flex gap-2">
            {years.map((y: number) => (
              <button
                key={y}
                onClick={() => setSelectedYear(y)}
                className={`px-3 py-1 rounded ${
                  selectedYear === y ? "bg-indigo-600 text-white" : "bg-white border"
                }`}
              >
                {y}
              </button>
            ))}
          </div>
        </div>

        <ChartControls
          chartType={chartType}
          setChartType={(t: string) => setChartType(t as any)}
          threshold={threshold}
          setThreshold={(n: number) => setThreshold(n)}
        />

        <div className="bg-white p-4 rounded shadow">
          <SalesChart data={filtered} chartType={chartType} threshold={threshold} />
        </div>
      </div>
    </DashboardTemplate>
  );
}
