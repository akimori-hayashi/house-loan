"use client";

import { MortgageInput, calculateMortgage } from "@/lib/mortgage";

interface ScenarioTableProps {
  baseInput: MortgageInput;
}

function fmt(n: number) {
  return Math.round(n).toLocaleString();
}

export default function ScenarioTable({ baseInput }: ScenarioTableProps) {
  const offsets = [-1.0, -0.5, 0, 0.5, 1.0];

  const scenarios = offsets.map((offset) => {
    const rate = Math.max(0, baseInput.annualRate + offset);
    const result = calculateMortgage({ ...baseInput, annualRate: rate });
    return {
      label:
        offset === 0
          ? `${rate.toFixed(2)}%（現在）`
          : `${rate.toFixed(2)}% (${offset > 0 ? "+" : ""}${offset}%)`,
      rate,
      offset,
      monthlyPayment: result.monthlyPayment,
      totalPayment: result.totalPayment,
      totalInterest: result.totalInterest,
    };
  });

  return (
    <div className="bg-white rounded-2xl shadow-lg p-5">
      <h3 className="text-base font-bold text-gray-700 mb-4">
        金利シナリオ比較
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[600px]">
          <thead>
            <tr className="bg-gray-50 text-gray-600">
              <th className="text-left py-2 px-3 font-semibold">金利</th>
              <th className="text-right py-2 px-3 font-semibold">毎月返済額</th>
              <th className="text-right py-2 px-3 font-semibold">総返済額</th>
              <th className="text-right py-2 px-3 font-semibold">総利息</th>
              <th className="text-right py-2 px-3 font-semibold">月額差</th>
            </tr>
          </thead>
          <tbody>
            {scenarios.map((s) => {
              const baseMonthly = scenarios[2].monthlyPayment;
              const diff = s.monthlyPayment - baseMonthly;
              const isBase = s.offset === 0;

              return (
                <tr
                  key={s.rate}
                  className={
                    isBase
                      ? "bg-blue-50 font-bold"
                      : s.offset % 2 === 0
                      ? "bg-white"
                      : "bg-gray-50"
                  }
                >
                  <td className="py-2 px-3">
                    <span
                      className={
                        isBase
                          ? "text-blue-700 font-bold"
                          : s.offset > 0
                          ? "text-red-600"
                          : "text-green-600"
                      }
                    >
                      {s.label}
                    </span>
                  </td>
                  <td className="text-right py-2 px-3">
                    {fmt(s.monthlyPayment)}円
                  </td>
                  <td className="text-right py-2 px-3">
                    {Math.round(s.totalPayment / 10000).toLocaleString()}万円
                  </td>
                  <td className="text-right py-2 px-3 text-orange-500">
                    {Math.round(s.totalInterest / 10000).toLocaleString()}万円
                  </td>
                  <td className="text-right py-2 px-3">
                    {isBase ? (
                      <span className="text-gray-400">基準</span>
                    ) : (
                      <span className={diff > 0 ? "text-red-500" : "text-green-500"}>
                        {diff > 0 ? "+" : ""}
                        {fmt(diff)}円
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
