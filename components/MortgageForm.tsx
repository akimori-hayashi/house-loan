"use client";

import { useState } from "react";
import { MortgageInput, RepaymentMethod, InterestType } from "@/lib/mortgage";

interface MortgageFormProps {
  onCalculate: (input: MortgageInput) => void;
}

const YEAR_OPTIONS = Array.from({ length: 50 }, (_, i) => i + 1);

export default function MortgageForm({ onCalculate }: MortgageFormProps) {
  const [loanAmount, setLoanAmount] = useState(3000);
  const [years, setYears] = useState(35);
  const [annualRate, setAnnualRate] = useState(1.5);
  const [interestType, setInterestType] = useState<InterestType>("fixed");
  const [repaymentMethod, setRepaymentMethod] =
    useState<RepaymentMethod>("equal-payment");
  const [hasBonusPayment, setHasBonusPayment] = useState(false);
  const [bonusPayment, setBonusPayment] = useState(50);
  const [propertyPrice, setPropertyPrice] = useState<number | "">("");
  const [downPayment, setDownPayment] = useState<number | "">("");
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handlePropertyPriceChange = (val: number) => {
    setPropertyPrice(val);
    if (downPayment !== "") {
      setLoanAmount(Math.max(0, val - Number(downPayment)));
    }
  };

  const handleDownPaymentChange = (val: number) => {
    setDownPayment(val);
    if (propertyPrice !== "") {
      setLoanAmount(Math.max(0, Number(propertyPrice) - val));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCalculate({
      loanAmount,
      years,
      annualRate,
      repaymentMethod,
      bonusPayment,
      hasBonusPayment,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-lg p-6 space-y-6"
    >
      <h2 className="text-xl font-bold text-gray-800 border-b pb-3">
        ローン条件の入力
      </h2>

      {/* 借入金額 */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-gray-700">
          借入金額
          <span className="ml-2 text-blue-600 font-bold text-base">
            {loanAmount.toLocaleString()}万円
          </span>
        </label>
        <input
          type="range"
          min={500}
          max={10000}
          step={100}
          value={loanAmount}
          onChange={(e) => setLoanAmount(Number(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
        />
        <div className="flex justify-between text-xs text-gray-500">
          <span>500万円</span>
          <span>1億円</span>
        </div>
        <input
          type="number"
          min={500}
          max={10000}
          value={loanAmount}
          onChange={(e) => setLoanAmount(Number(e.target.value))}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* 借入期間 */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-gray-700">
          借入期間
        </label>
        <select
          value={years}
          onChange={(e) => setYears(Number(e.target.value))}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          {YEAR_OPTIONS.map((y) => (
            <option key={y} value={y}>
              {y}年
            </option>
          ))}
        </select>
      </div>

      {/* 金利 */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-gray-700">
          年利（%）
        </label>
        <input
          type="number"
          min={0}
          max={20}
          step={0.01}
          value={annualRate}
          onChange={(e) => setAnnualRate(Number(e.target.value))}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* 金利タイプ */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-gray-700">
          金利タイプ
        </label>
        <div className="flex rounded-lg overflow-hidden border border-gray-300">
          <button
            type="button"
            onClick={() => setInterestType("fixed")}
            className={`flex-1 py-2 text-sm font-medium transition-colors ${
              interestType === "fixed"
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-600 hover:bg-gray-50"
            }`}
          >
            固定金利
          </button>
          <button
            type="button"
            onClick={() => setInterestType("variable")}
            className={`flex-1 py-2 text-sm font-medium transition-colors ${
              interestType === "variable"
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-600 hover:bg-gray-50"
            }`}
          >
            変動金利
          </button>
        </div>
        {interestType === "variable" && (
          <p className="text-xs text-amber-600 bg-amber-50 p-2 rounded-lg">
            ※変動金利は将来的に金利が変動する可能性があります。下の金利シナリオ比較で複数のケースを確認してください。
          </p>
        )}
      </div>

      {/* 詳細オプション（折りたたみ） */}
      <div>
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
        >
          <span>{showAdvanced ? "▲" : "▼"}</span>
          詳細オプション
        </button>

        {showAdvanced && (
          <div className="mt-4 space-y-5 border-t pt-4">
            {/* 返済方式 */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                返済方式
              </label>
              <div className="flex rounded-lg overflow-hidden border border-gray-300">
                <button
                  type="button"
                  onClick={() => setRepaymentMethod("equal-payment")}
                  className={`flex-1 py-2 text-sm font-medium transition-colors ${
                    repaymentMethod === "equal-payment"
                      ? "bg-blue-600 text-white"
                      : "bg-white text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  元利均等返済
                </button>
                <button
                  type="button"
                  onClick={() => setRepaymentMethod("equal-principal")}
                  className={`flex-1 py-2 text-sm font-medium transition-colors ${
                    repaymentMethod === "equal-principal"
                      ? "bg-blue-600 text-white"
                      : "bg-white text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  元金均等返済
                </button>
              </div>
              <p className="text-xs text-gray-500">
                {repaymentMethod === "equal-payment"
                  ? "毎月の返済額が一定。家計管理がしやすい。"
                  : "初期の返済額が高いが、総利息が少なくなる。"}
              </p>
            </div>

            {/* ボーナス返済 */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasBonusPayment}
                  onChange={(e) => setHasBonusPayment(e.target.checked)}
                  className="w-4 h-4 text-blue-600"
                />
                ボーナス返済あり
              </label>
              {hasBonusPayment && (
                <div className="space-y-1">
                  <label className="text-xs text-gray-600">
                    ボーナス返済額（万円/回・年2回）
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={bonusPayment}
                    onChange={(e) => setBonusPayment(Number(e.target.value))}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
              )}
            </div>

            {/* 物件価格・頭金 */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-gray-700">
                物件価格から自動計算（任意）
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-600">物件価格（万円）</label>
                  <input
                    type="number"
                    min={0}
                    value={propertyPrice}
                    onChange={(e) =>
                      handlePropertyPriceChange(Number(e.target.value))
                    }
                    placeholder="例: 4000"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-600">頭金（万円）</label>
                  <input
                    type="number"
                    min={0}
                    value={downPayment}
                    onChange={(e) =>
                      handleDownPaymentChange(Number(e.target.value))
                    }
                    placeholder="例: 500"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
              </div>
              {propertyPrice !== "" && downPayment !== "" && (
                <p className="text-xs text-blue-600">
                  借入金額: {Math.max(0, Number(propertyPrice) - Number(downPayment)).toLocaleString()}万円
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl text-base transition-colors shadow-md"
      >
        計算する
      </button>
    </form>
  );
}
