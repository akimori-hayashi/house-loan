"use client";

import { MortgageResult } from "@/lib/mortgage";

interface ResultCardsProps {
  result: MortgageResult;
}

function formatYen(amount: number): string {
  return `${Math.round(amount).toLocaleString()}円`;
}

function formatManyen(amount: number): string {
  return `${Math.round(amount / 10000).toLocaleString()}万円`;
}

export default function ResultCards({ result }: ResultCardsProps) {
  const { monthlyPayment, totalPayment, totalInterest, interestRatio } = result;

  const cards = [
    {
      label: "毎月返済額",
      value: formatYen(monthlyPayment),
      sub: "（ボーナス除く）",
      color: "bg-blue-600",
      textColor: "text-blue-600",
      bgLight: "bg-blue-50",
    },
    {
      label: "総返済額",
      value: formatManyen(totalPayment),
      sub: `${Math.round(totalPayment).toLocaleString()}円`,
      color: "bg-green-600",
      textColor: "text-green-600",
      bgLight: "bg-green-50",
    },
    {
      label: "総支払利息",
      value: formatManyen(totalInterest),
      sub: `${Math.round(totalInterest).toLocaleString()}円`,
      color: "bg-orange-500",
      textColor: "text-orange-500",
      bgLight: "bg-orange-50",
    },
    {
      label: "利息負担率",
      value: `${interestRatio.toFixed(1)}%`,
      sub: "総利息 ÷ 借入金額",
      color: "bg-purple-600",
      textColor: "text-purple-600",
      bgLight: "bg-purple-50",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`${card.bgLight} rounded-2xl p-4 flex flex-col items-center text-center shadow-sm border border-white`}
        >
          <span className="text-xs font-semibold text-gray-500 mb-2">
            {card.label}
          </span>
          <span className={`text-xl md:text-2xl font-extrabold ${card.textColor} leading-tight`}>
            {card.value}
          </span>
          <span className="text-xs text-gray-400 mt-1">{card.sub}</span>
        </div>
      ))}
    </div>
  );
}
