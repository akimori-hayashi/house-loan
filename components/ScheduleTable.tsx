"use client";

import { useState } from "react";
import { MonthlyRecord, YearlyRecord } from "@/lib/mortgage";

interface ScheduleTableProps {
  monthlyRecords: MonthlyRecord[];
  yearlyRecords: YearlyRecord[];
}

function fmt(n: number) {
  return Math.round(n).toLocaleString();
}

export default function ScheduleTable({
  monthlyRecords,
  yearlyRecords,
}: ScheduleTableProps) {
  const [view, setView] = useState<"yearly" | "monthly">("yearly");

  return (
    <div className="bg-white rounded-2xl shadow-lg p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-bold text-gray-700">返済スケジュール</h3>
        <div className="flex rounded-lg overflow-hidden border border-gray-300 text-sm">
          <button
            onClick={() => setView("yearly")}
            className={`px-4 py-1.5 font-medium transition-colors ${
              view === "yearly"
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-600 hover:bg-gray-50"
            }`}
          >
            年次
          </button>
          <button
            onClick={() => setView("monthly")}
            className={`px-4 py-1.5 font-medium transition-colors ${
              view === "monthly"
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-600 hover:bg-gray-50"
            }`}
          >
            月次
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        {view === "yearly" ? (
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-gray-600">
                <th className="text-left py-2 px-3 font-semibold">年</th>
                <th className="text-right py-2 px-3 font-semibold">年間返済額</th>
                <th className="text-right py-2 px-3 font-semibold">うち元金</th>
                <th className="text-right py-2 px-3 font-semibold">うち利息</th>
                <th className="text-right py-2 px-3 font-semibold">残高</th>
              </tr>
            </thead>
            <tbody>
              {yearlyRecords.map((r, i) => (
                <tr
                  key={r.year}
                  className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
                >
                  <td className="py-2 px-3 font-medium">{r.year}年目</td>
                  <td className="text-right py-2 px-3">{fmt(r.yearlyPayment)}円</td>
                  <td className="text-right py-2 px-3 text-blue-600">
                    {fmt(r.yearlyPrincipal)}円
                  </td>
                  <td className="text-right py-2 px-3 text-orange-500">
                    {fmt(r.yearlyInterest)}円
                  </td>
                  <td className="text-right py-2 px-3 font-medium">
                    {Math.round(r.balance / 10000).toLocaleString()}万円
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="max-h-96 overflow-y-auto">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-gray-50">
                <tr className="text-gray-600">
                  <th className="text-left py-2 px-3 font-semibold">回</th>
                  <th className="text-right py-2 px-3 font-semibold">返済額</th>
                  <th className="text-right py-2 px-3 font-semibold">元金</th>
                  <th className="text-right py-2 px-3 font-semibold">利息</th>
                  <th className="text-right py-2 px-3 font-semibold">残高</th>
                </tr>
              </thead>
              <tbody>
                {monthlyRecords.map((r, i) => (
                  <tr
                    key={r.month}
                    className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
                  >
                    <td className="py-1.5 px-3 text-gray-500">
                      {r.year}年{((r.month - 1) % 12) + 1}月
                    </td>
                    <td className="text-right py-1.5 px-3">{fmt(r.payment)}円</td>
                    <td className="text-right py-1.5 px-3 text-blue-600">
                      {fmt(r.principal)}円
                    </td>
                    <td className="text-right py-1.5 px-3 text-orange-500">
                      {fmt(r.interest)}円
                    </td>
                    <td className="text-right py-1.5 px-3">
                      {Math.round(r.balance / 10000).toLocaleString()}万円
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
