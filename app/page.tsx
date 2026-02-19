"use client";

import { useState } from "react";
import MortgageForm from "@/components/MortgageForm";
import ResultCards from "@/components/ResultCards";
import MortgageCharts from "@/components/MortgageCharts";
import ScheduleTable from "@/components/ScheduleTable";
import ScenarioTable from "@/components/ScenarioTable";
import AIAnalysis from "@/components/AIAnalysis";
import { MortgageInput, MortgageResult, calculateMortgage } from "@/lib/mortgage";

export default function Home() {
  const [result, setResult] = useState<MortgageResult | null>(null);
  const [currentInput, setCurrentInput] = useState<MortgageInput | null>(null);

  const handleCalculate = (input: MortgageInput) => {
    const calc = calculateMortgage(input);
    setResult(calc);
    setCurrentInput(input);

    setTimeout(() => {
      document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* ヘッダー */}
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-3">
          <span className="text-2xl">🏠</span>
          <div>
            <h1 className="text-xl font-extrabold text-gray-800 leading-tight">
              住宅ローン返済シミュレーター
            </h1>
            <p className="text-xs text-gray-500">
              毎月の返済額・総返済額を無料で即計算。AIによる返済プラン解説付き。
            </p>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* 構造化データ（SEO） */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "住宅ローン返済シミュレーター",
              description:
                "借入金額・金利・返済期間を入力するだけで毎月の返済額・総返済額を即計算。金利シナリオ比較やAIによる返済プラン解説機能付き。",
              applicationCategory: "FinanceApplication",
              operatingSystem: "Any",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "JPY",
              },
            }),
          }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 入力フォーム */}
          <div className="lg:col-span-1">
            <MortgageForm onCalculate={handleCalculate} />

            {/* SEO説明テキスト */}
            <div className="mt-4 bg-white rounded-2xl shadow-sm p-4 text-xs text-gray-500 space-y-1.5">
              <p className="font-semibold text-gray-600">このシミュレーターについて</p>
              <p>借入金額・金利・返済期間を入力するだけで、毎月の返済額・総返済額・総支払利息を即座に計算します。</p>
              <p>元利均等返済・元金均等返済の両方式に対応。金利シナリオ比較で変動リスクも確認できます。</p>
              <p>Claude AIによる返済プラン解説で、専門的なアドバイスを無料で取得できます。</p>
            </div>
          </div>

          {/* 結果表示エリア */}
          <div className="lg:col-span-2 space-y-6" id="results">
            {result && currentInput ? (
              <>
                <ResultCards result={result} />
                <MortgageCharts yearlyRecords={result.yearlyRecords} />
                <ScheduleTable
                  monthlyRecords={result.monthlyRecords}
                  yearlyRecords={result.yearlyRecords}
                />
                <ScenarioTable baseInput={currentInput} />
                <AIAnalysis input={currentInput} result={result} />
              </>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                <span className="text-6xl mb-4">📊</span>
                <p className="text-lg font-medium">左のフォームから計算してください</p>
                <p className="text-sm mt-1">
                  借入金額・金利・期間を入力して「計算する」ボタンを押してください
                </p>
              </div>
            )}
          </div>
        </div>

        {/* よくある質問（SEO・AEO・LLMO対応） */}
        <section className="mt-12 bg-white rounded-2xl shadow-sm p-6" aria-label="よくある質問">
          <h2 className="text-lg font-bold text-gray-800 mb-5">
            住宅ローンに関するよくある質問
          </h2>
          <div className="space-y-4" itemScope itemType="https://schema.org/FAQPage">
            {[
              {
                q: "元利均等返済と元金均等返済の違いは何ですか？",
                a: "元利均等返済は毎月の返済額が一定で家計管理がしやすい方式です。元金均等返済は元金の返済額が一定で、初期の返済額は高いものの総支払利息が少なくなります。一般的に住宅ローンでは元利均等返済が多く選ばれています。",
              },
              {
                q: "固定金利と変動金利はどちらが得ですか？",
                a: "固定金利は返済期間中に金利が変わらないため、将来の返済計画を立てやすいメリットがあります。変動金利は一般的に固定金利より低い金利から始まりますが、金利が上昇すると返済額が増えるリスクがあります。金利シナリオ比較機能で複数のケースを確認することをおすすめします。",
              },
              {
                q: "繰上返済はいつ行うのが効果的ですか？",
                a: "繰上返済は早ければ早いほど利息の削減効果が大きくなります。特に借入初期は利息の割合が高いため、借入から数年以内の繰上返済が最も効果的です。ただし、手元資金の余裕を確保した上で行うことが重要です。",
              },
              {
                q: "住宅ローンの借入可能額の目安は？",
                a: "一般的に住宅ローンの借入可能額の目安は年収の5〜7倍程度、毎月の返済額は手取り収入の25〜30%以内が無理のない範囲とされています。このシミュレーターで毎月の返済額を確認し、ご自身の収入に合わせてご検討ください。",
              },
              {
                q: "住宅ローンの計算式はどうなっていますか？",
                a: "元利均等返済の毎月返済額は「借入金額 × 月利 × (1+月利)^返済回数 ÷ ((1+月利)^返済回数 - 1)」で計算されます。月利は年利÷12で求めます。元金均等返済は月々の元金返済額が「借入金額÷返済回数」で固定され、利息は残高×月利で計算されます。",
              },
            ].map(({ q, a }) => (
              <details
                key={q}
                className="border-b border-gray-100 pb-4"
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
              >
                <summary
                  className="text-sm font-semibold text-gray-700 cursor-pointer hover:text-blue-600"
                  itemProp="name"
                >
                  {q}
                </summary>
                <div
                  itemScope
                  itemProp="acceptedAnswer"
                  itemType="https://schema.org/Answer"
                >
                  <p
                    className="mt-2 text-sm text-gray-600 leading-relaxed pl-4"
                    itemProp="text"
                  >
                    {a}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* フッター */}
        <footer className="mt-8 text-center text-xs text-gray-400 pb-8">
          <p>
            ※このシミュレーターの計算結果は参考値です。実際のローン条件は金融機関によって異なります。
          </p>
          <p className="mt-1">
            詳細は各金融機関またはファイナンシャルプランナーにご相談ください。
          </p>
        </footer>
      </div>
    </main>
  );
}
