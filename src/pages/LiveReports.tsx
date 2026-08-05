import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import type { RootState } from "../redux/store";
import { getLivePrices } from "../services/CoinService";
import styles from "../styles/LiveReports.module.css";

type LivePrices = Record<string, { USD: number }>;

type ChartPoint = {
  time: string;
  [symbol: string]: string | number;
};

export default function LiveReports() {
  const [livePrices, setLivePrices] = useState<LivePrices>({});
  const [chartData, setChartData] = useState<ChartPoint[]>([]);
  const [errorMessage, setErrorMessage] = useState("");

  const selectedCoins = useSelector(
    (state: RootState) => state.selectedCoins.selectedCoins
  );

  useEffect(() => {
    setChartData([]);
    setLivePrices({});
    setErrorMessage("");

    let isCancelled = false;
    let isLoading = false;
    let intervalId: ReturnType<typeof setInterval>;

    async function loadLivePrices() {
      if (isLoading) {
        return;
      }

      if (selectedCoins.length === 0) {
        return;
      }

      isLoading = true;

      try {
        const data = await getLivePrices(selectedCoins);

        if (isCancelled) {
          return;
        }

        setLivePrices(data);
        setErrorMessage("");

        const newPoint: ChartPoint = {
          time: new Date().toLocaleTimeString(),
        };

        Object.entries(data).forEach(([symbol, priceData]) => {
          newPoint[symbol.toUpperCase()] = priceData.USD;
        });

        setChartData((previous) => {
          return [...previous, newPoint].slice(-30);
        });
      } catch (error) {
        console.error(error);

        const message =
          error instanceof Error
            ? error.message
            : "Failed to load live prices.";

        if (!isCancelled) {
          setErrorMessage(message);

          if (message.toLowerCase().includes("rate")) {
            clearInterval(intervalId);
          }
        }
      } finally {
        isLoading = false;
      }
    }

    loadLivePrices();
    // נאלץ עידכון של 30 שניות בגלל מגבלות ה API
    intervalId = setInterval(loadLivePrices, 30000);

    return () => {
      isCancelled = true;
      clearInterval(intervalId);
    };
  }, [selectedCoins]);

  const colors = [
    "#f7931a",
    "#627eea",
    "#26a17b",
    "#0052ff",
    "#23292f",
  ];

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Live Reports</h1>

      {selectedCoins.length === 0 ? (
        <p className={styles.emptyMessage}>
          Select coins on the Home page to view live reports.
        </p>
      ) : errorMessage ? (
        <p className={styles.emptyMessage}>{errorMessage}</p>
      ) : (
        <>
          <div className={styles.prices}>
            {Object.entries(livePrices).map(([symbol, priceData]) => (
              <div key={symbol} className={styles.priceItem}>
                <strong>{symbol}</strong>
                <br />
                ${priceData.USD}
              </div>
            ))}
          </div>

          <div className={styles.chartCard}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="time" />

                <YAxis domain={["dataMin", "dataMax"]} />

                <Tooltip />

                <Legend />

                {selectedCoins.map((coin, index) => (
                  <Line
                    key={coin.id}
                    type="monotone"
                    dataKey={coin.symbol.toUpperCase()}
                    name={coin.symbol.toUpperCase()}
                    stroke={colors[index % colors.length]}
                    strokeWidth={3}
                    dot={false}
                    isAnimationActive={false}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className={styles.smallCharts}>
            {selectedCoins.map((coin) => (
              <div key={coin.id} className={styles.smallChartCard}>
                <h3>{coin.symbol.toUpperCase()}</h3>

                <ResponsiveContainer width="100%" height={180}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="time" hide />

                    <YAxis domain={["dataMin", "dataMax"]} />

                    <Tooltip />

                    <Line
                      type="monotone"
                      dataKey={coin.symbol.toUpperCase()}
                      name={coin.symbol.toUpperCase()}
                      dot={false}
                      isAnimationActive={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}