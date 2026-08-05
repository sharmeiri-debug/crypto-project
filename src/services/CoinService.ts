import type { Coin } from "../models/Coin";
import type { Prices } from "../models/Prices";
import type { CoinRecommendationData } from "../models/CoinRecommendationData";
const coinsUrl =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false";

export async function getCoins(): Promise<Coin[]> {
  const response = await fetch(coinsUrl);

  if (!response.ok) {
    throw new Error(`Failed to fetch coins: ${response.status}`);
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error("CoinGecko did not return a coins array");
  }

  return data;
}

export async function getCoinPrices(id: string): Promise<Prices> {
  const response = await fetch(
    `https://api.coingecko.com/api/v3/coins/${id}`
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch coin prices: ${response.status}`);
  }

  const data = await response.json();

  return {
    usd: data.market_data.current_price.usd,
    eur: data.market_data.current_price.eur,
    ils: data.market_data.current_price.ils,
  };
}

export async function getLivePrices(
  selectedCoins: Coin[]
): Promise<Record<string, { USD: number }>> {
  if (selectedCoins.length === 0) {
    return {};
  }

  const ids = selectedCoins.map((coin) => coin.id).join(",");

  const response = await fetch(
    `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd`
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch live prices (${response.status})`);
  }

  const data = await response.json();

  const result: Record<string, { USD: number }> = {};

  selectedCoins.forEach((coin) => {
    result[coin.symbol.toUpperCase()] = {
      USD: data[coin.id]?.usd ?? 0,
    };
  });

  return result;
}
export async function getCoinRecommendationData(
  id: string
): Promise<CoinRecommendationData> {
  const response = await fetch(
    `https://api.coingecko.com/api/v3/coins/${id}?localization=false&tickers=false&community_data=false&developer_data=false&sparkline=false`
  );

  if (!response.ok) {
    throw new Error(
      `Failed to fetch coin recommendation data (${response.status})`
    );
  }

  const data = await response.json();
  const marketData = data.market_data;

  if (!marketData) {
    throw new Error("CoinGecko did not return market data.");
  }

  return {
    name: data.name,
    current_price_usd: marketData.current_price?.usd ?? 0,
    market_cap_usd: marketData.market_cap?.usd ?? 0,
    volume_24h_usd: marketData.total_volume?.usd ?? 0,

    price_change_percentage_30d_in_currency:
      marketData.price_change_percentage_30d ?? 0,

    price_change_percentage_60d_in_currency:
      marketData.price_change_percentage_60d ?? 0,

    price_change_percentage_200d_in_currency:
      marketData.price_change_percentage_200d ?? 0,
  };
}