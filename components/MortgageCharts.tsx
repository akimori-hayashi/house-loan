"use client";

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { YearlyRecord } from "@/lib/mortgage";

interface MortgageChartsProps {
  yearlyRecords: YearlyRecord[];
}

export default function MortgageCharts({ yearlyRecords }: MortgageChartsProps) {
  const balanceData = yearlyRecords.map((r) => ({
    year: `${r.year}年`,
    残債: Math.round(r.balance / 10000),
  }));

  const stackData = yearlyRecords.map((r) => ({
    year: `${r.year}年`,
    元金: Math.round(r.yearlyPrincipal / 10000),
    利息: Math.round(r.yearlyInterest / 10000),
  }));

  return (
    <div className="space-y-8">
      {/* 残債推移グラフ */}
      <div className="bg-white rounded-2xl shadow-lg p-5">
        <h3 className="text-base font-bold text-gray-700 mb-4">
          残債推移（年次）
        </h3>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={balanceData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis
              dataKey="year"
              tick={{ fontSize: 11 }}
              interval={Math.floor(yearlyRecords.length / 10)}
            />
            <YAxis
              tickFormatter={(v) => `${v}万`}
              tick={{ fontSize: 11 }}
              width={55}
            />
            <Tooltip
              formatter={(value: number | undefined) => [`${(value ?? 0).toLocaleString()}万円`, "残債"]}
            />
            <Line
              type="monotone"
              dataKey="残債"
              stroke="#2563eb"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 元金 vs 利息 積み上げ棒グラフ */}
      <div className="bg-white rounded-2xl shadow-lg p-5">
        <h3 className="text-base font-bold text-gray-700 mb-4">
          元金 vs 利息（年次）
        </h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={stackData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis
              dataKey="year"
              tick={{ fontSize: 11 }}
              interval={Math.floor(yearlyRecords.length / 10)}
            />
            <YAxis
              tickFormatter={(v) => `${v}万`}
              tick={{ fontSize: 11 }}
              width={55}
            />
            <Tooltip
              formatter={(value: number | undefined, name: string | undefined) => [
                `${(value ?? 0).toLocaleString()}万円`,
                name ?? "",
              ]}
            />
            <Legend />
            <Bar dataKey="元金" stackId="a" fill="#2563eb" radius={[0, 0, 0, 0]} />
            <Bar dataKey="利息" stackId="a" fill="#f97316" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
