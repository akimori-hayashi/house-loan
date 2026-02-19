"use client";

import { useState } from "react";
import { MortgageInput, MortgageResult } from "@/lib/mortgage";

interface AIAnalysisProps {
  input: MortgageInput;
  result: MortgageResult;
}

export default function AIAnalysis({ input, result }: AIAnalysisProps) {
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);
  const [started, setStarted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    setStarted(true);
    setAnalysis("");

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          loanAmount: input.loanAmount,
          annualRate: input.annualRate,
          years: input.years,
          repaymentMethod: input.repaymentMethod,
          monthlyPayment: result.monthlyPayment,
          totalPayment: result.totalPayment,
          totalInterest: result.totalInterest,
          interestRatio: result.interestRatio,
        }),
      });

      if (!res.ok) throw new Error("API error");

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) throw new Error("No reader");

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const text = decoder.decode(value, { stream: true });
        setAnalysis((prev) => prev + text);
      }
    } catch {
      setAnalysis("解析中にエラーが発生しました。APIキーが設定されているか確認してください。");
    } finally {
      setLoading(false);
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const el = document.createElement("textarea");
      el.value = window.location.href;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl shadow-lg p-5 border border-indigo-100">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">🤖</span>
        <h3 className="text-base font-bold text-gray-700">AIによる返済プラン解説</h3>
      </div>

      {!started ? (
        <div className="text-center py-4">
          <p className="text-sm text-gray-500 mb-4">
            Claude AIがあなたの返済プランを分析し、わかりやすく解説します。
          </p>
          <button
            onClick={handleAnalyze}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl text-sm transition-colors shadow-md"
          >
            AIがこの返済プランを解説
          </button>
        </div>
      ) : (
        <div>
          {loading && !analysis && (
            <div className="flex items-center gap-2 text-sm text-indigo-600 py-2">
              <span className="animate-spin text-lg">⏳</span>
              <span>AIが分析中...</span>
            </div>
          )}
          {analysis && (
            <div className="prose prose-sm max-w-none">
              <div className="bg-white rounded-xl p-4 text-sm text-gray-700 leading-relaxed whitespace-pre-wrap border border-indigo-100 shadow-inner">
                {analysis}
              </div>
            </div>
          )}
          {!loading && analysis && (
            <button
              onClick={handleAnalyze}
              className="mt-3 text-xs text-indigo-500 hover:text-indigo-700 underline"
            >
              再度解説を取得する
            </button>
          )}
        </div>
      )}

      {/* 結果のリンクをコピー */}
      <div className="mt-4 pt-4 border-t border-indigo-100">
        <button
          onClick={handleCopyLink}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
        >
          <span>{copied ? "✅" : "🔗"}</span>
          <span>{copied ? "コピーしました！" : "結果のリンクをコピー"}</span>
        </button>
      </div>
    </div>
  );
}
