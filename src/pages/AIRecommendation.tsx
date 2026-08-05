import { useState } from "react";
import { useSelector } from "react-redux";

import type { RootState } from "../redux/store";

import { getCoinRecommendationData } from "../services/CoinService";
import { getAIRecommendation } from "../services/AIService";

import styles from "../styles/AIRecommendation.module.css";

export default function AIRecommendation() {
  const [selectedCoinId, setSelectedCoinId] = useState("");
  const [recommendation, setRecommendation] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const selectedCoins = useSelector(
    (state: RootState) => state.selectedCoins.selectedCoins
  );

  async function handleGetRecommendation() {
    if (!selectedCoinId || isLoading) {
      return;
    }

    try {
      setIsLoading(true);
      setRecommendation("");
      setErrorMessage("");

      const coinData =
        await getCoinRecommendationData(selectedCoinId);

      const result =
        await getAIRecommendation(coinData);

      setRecommendation(result);
    } catch (error) {
      console.error("AI recommendation error:", error);

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Failed to get AI recommendation."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>AI Recommendation</h1>

      {selectedCoins.length === 0 ? (
        <p className={styles.emptyMessage}>
          Select coins on the Home page first.
        </p>
      ) : (
        <>
          <div className={styles.controls}>
            <select
              className={styles.select}
              value={selectedCoinId}
              onChange={(event) => {
                setSelectedCoinId(event.target.value);
                setRecommendation("");
                setErrorMessage("");
              }}
            >
              <option value="">Select a coin</option>

              {selectedCoins.map((coin) => (
                <option key={coin.id} value={coin.id}>
                  {coin.name} ({coin.symbol.toUpperCase()})
                </option>
              ))}
            </select>

            <button
              className={styles.button}
              onClick={handleGetRecommendation}
              disabled={!selectedCoinId || isLoading}
            >
              {isLoading
                ? "Analyzing..."
                : "Get AI Recommendation"}
            </button>
          </div>

          {errorMessage && (
            <p className={styles.emptyMessage}>
              {errorMessage}
            </p>
          )}

          {recommendation && (
            <div className={styles.recommendation}>
              <h2>Recommendation</h2>
              <p>{recommendation}</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}