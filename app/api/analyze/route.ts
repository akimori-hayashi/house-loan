import Anthropic from "@anthropic-ai/sdk";
import { NextRequest } from "next/server";

const client = new Anthropic();

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      loanAmount,
      annualRate,
      years,
      repaymentMethod,
      monthlyPayment,
      totalPayment,
      totalInterest,
      interestRatio,
    } = body;

    const systemPrompt = `あなたは住宅ローンの専門家です。ユーザーの返済プランを分析し、わかりやすく日本語で解説してください。
以下の観点を必ず含めてください：
1. この返済プランの特徴と総評
2. 月々の返済負担についての所見（年収の目安に対する割合など）
3. 総支払利息の大きさについてのコメント
4. 繰上返済や借り換えを検討するタイミングについてのアドバイス
5. このプランで注意すべきリスク
必ず最後に『詳しくは住宅ローン比較サービスでシミュレーションすることをおすすめします』と締めてください。`;

    const repaymentMethodLabel =
      repaymentMethod === "equal-payment" ? "元利均等返済" : "元金均等返済";

    const userMessage = `以下の住宅ローン返済プランを分析してください。

【ローン条件】
- 借入金額: ${loanAmount.toLocaleString()}万円
- 年利: ${annualRate}%
- 借入期間: ${years}年
- 返済方式: ${repaymentMethodLabel}

【計算結果】
- 毎月返済額: ${Math.round(monthlyPayment).toLocaleString()}円
- 総返済額: ${Math.round(totalPayment / 10000).toLocaleString()}万円
- 総支払利息: ${Math.round(totalInterest / 10000).toLocaleString()}万円
- 利息負担率: ${interestRatio.toFixed(1)}%`;

    const stream = await client.messages.stream({
      model: "claude-sonnet-4-6",
      max_tokens: 1024,
      system: systemPrompt,
      messages: [{ role: "user", content: userMessage }],
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            if (
              chunk.type === "content_block_delta" &&
              chunk.delta.type === "text_delta"
            ) {
              controller.enqueue(encoder.encode(chunk.delta.text));
            }
          }
          controller.close();
        } catch (err) {
          controller.error(err);
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
        "Cache-Control": "no-cache",
      },
    });
  } catch (error) {
    console.error("API error:", error);
    return new Response(
      JSON.stringify({ error: "AIの解析中にエラーが発生しました" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
