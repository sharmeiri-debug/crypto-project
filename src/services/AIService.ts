import type { CoinRecommendationData } from "../models/CoinRecommendationData";

export async function getAIRecommendation(
  coinData: CoinRecommendationData
): Promise<string> {
  const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY;

  if (!apiKey) {
    throw new Error("OpenRouter API key is missing.");
  }

  const prompt = `
You are a professional cryptocurrency analyst.

Analyze ONLY the following cryptocurrency data:

${JSON.stringify(coinData, null, 2)}

Your answer MUST contain exactly two sections.

1. Recommendation
Answer ONLY one of the following:
- Buy
- Do Not Buy

2. Explanation
Write one paragraph (5-8 sentences) explaining WHY you recommend buying or not buying the coin.

Base your explanation on:
- Current price
- Market capitalization
- 24-hour trading volume
- 30-day price change
- 60-day price change
- 200-day price change

Do not write anything else.
`;

  const response = await fetch(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openrouter/free",
        messages: [
          {
            role: "system",
            content:
              "You are a careful cryptocurrency market analyst. Base your answer only on the supplied data.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error?.message ??
        `Failed to get AI recommendation (${response.status})`
    );
  }

  const recommendation =
    data.choices?.[0]?.message?.content;

  if (!recommendation) {
    throw new Error("OpenRouter did not return a recommendation.");
  }

  return recommendation;
}