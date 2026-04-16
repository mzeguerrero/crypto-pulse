import { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function AnalysisPage() {
  const [coins, setCoins] = useState([]);
  const [selectedCoinId, setSelectedCoinId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currency] = useState("usd");

  useEffect(() => {
    const fetchMarket = async () => {
      try {
        setLoading(true);

        const res = await fetch(
          `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=50&page=1&sparkline=true`
        );

        const data = await res.json();

        if (Array.isArray(data)) {
          setCoins(data);

          if (!selectedCoinId && data.length > 0) {
            setSelectedCoinId(data[0].id);
          }
        } else {
          setCoins([]);
        }
      } catch (err) {
        console.error(err);
        setCoins([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMarket();
  }, [currency]);

  const selectedCoin = coins.find((c) => c.id === selectedCoinId);

  const sparkline = selectedCoin?.sparkline_in_7d?.price || [];

  const chartData = {
    labels: sparkline.map((_, i) => i),
    datasets: [
      {
        label: selectedCoin
          ? `${selectedCoin.name} Price`
          : "Select Coin",
        data: sparkline,
        borderColor: "#ec4899",
        backgroundColor: "rgba(236,72,153,0.2)",
        fill: true,
        tension: 0.3,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 font-mono">

      {/* TITLE */}
      <h2 className="text-3xl font-black text-pink-500 mb-6">
        MARKET ANALYSIS
      </h2>

      {/* SELECT */}
      <select
        value={selectedCoinId || ""}
        onChange={(e) => setSelectedCoinId(e.target.value)}
        className="w-full p-3 mb-6 bg-black border border-pink-500 text-pink-400 rounded-md"
      >
        {coins.map((coin) => (
          <option key={coin.id} value={coin.id}>
            {coin.name} ({coin.symbol.toUpperCase()})
          </option>
        ))}
      </select>

      {/* LOADING */}
      {loading && (
        <div className="text-pink-400 animate-pulse text-center py-10">
          Loading market data...
        </div>
      )}

      {/* CHART */}
      {!loading && (
        <div className="h-[400px] bg-black border border-pink-900/40 rounded-xl p-4">
          <Line data={chartData} options={options} />
        </div>
      )}

    </div>
  );
}