import MarketChart from "../components/MarketChart";
import { useCrypto } from "../context/CryptoContext";

const Home = () => {
  const { coins, currency, setCurrency, loading, error } = useCrypto();

  return (
    <div className="min-h-screen bg-slate-950 text-white font-mono p-8">

      {/* HEADER */}
      <div className="flex justify-between items-start mb-12 border-l-4 border-pink-500 pl-6">

        <div>
          <h1 className="text-5xl font-black tracking-tighter uppercase italic">
            SYSTEM_TERMINAL // <span className="text-pink-500">GLOBAL_PULSE</span>
          </h1>

          <p className="text-xs opacity-50 font-bold tracking-[0.4em] mt-2">
            DATA_STREAM: ACTIVE // SOURCE: COINGECKO_NET_01
          </p>
        </div>

        {/* 🔥 FIXED CURRENCY VALUES (IMPORTANT) */}
        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          className="bg-black border-2 border-pink-500 text-pink-400 p-2 font-black uppercase outline-none cursor-pointer hover:bg-pink-500/10 transition-colors"
        >
          <option value="usd">USD</option>
          <option value="php">PHP</option>
          <option value="eur">EUR</option>
        </select>

      </div>

      {/* LOADING */}
      {loading && (
        <div className="text-center py-20 text-pink-400 animate-pulse">
          <h2 className="text-2xl font-black italic uppercase">
            SEARCHING_FOR_SATELLITE_LINK...
          </h2>
        </div>
      )}

      {/* ERROR */}
      {error && (
        <div className="text-center py-20 text-rose-500 font-black uppercase border border-rose-500 bg-rose-500/10 p-4">
          CRITICAL_ERROR: {error}
        </div>
      )}

      {/* GRID */}
      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">

          {(coins || []).map((coin) => (
            <div
              key={coin.id}
              className="group relative p-4 bg-black border border-pink-900/40 hover:border-pink-500 transition-all shadow-[0_0_15px_rgba(236,72,153,0.05)] rounded-md"
            >

              {/* ICON */}
              <div className="flex justify-between items-start mb-4">
                <img
                  src={`/crypto-icons/${coin.symbol.toLowerCase()}.png`}
                  alt={coin.name}
                  className="w-10 h-10 object-contain p-1 border border-pink-500/20 rounded"
                  onError={(e) => {
                    e.target.src = coin.image;
                  }}
                />

                <span className="text-[10px] font-bold text-pink-600">
                  #{coin.market_cap_rank}
                </span>
              </div>

              {/* NAME */}
              <div className="mb-4">
                <h3 className="text-sm font-black uppercase truncate">
                  {coin.name}
                </h3>

                <p className="text-[9px] text-pink-600 font-bold tracking-widest">
                  {coin.symbol.toUpperCase()}_DATA
                </p>
              </div>

              {/* PRICE */}
              <div className="border-t border-pink-500/10 pt-3 flex justify-between items-baseline">
                <span className="text-lg font-bold text-pink-400">
                  {currency.toUpperCase()} {coin.current_price?.toLocaleString()}
                </span>

                <span
                  className={`text-xs font-black ${
                    coin.price_change_percentage_24h >= 0
                      ? "text-lime-400"
                      : "text-rose-500"
                  }`}
                >
                  {coin.price_change_percentage_24h?.toFixed(2)}%
                </span>
              </div>

              {/* CHART */}
              <div className="mt-4 h-[60px] w-full">
                {coin.sparkline_in_7d?.price && (
                  <MarketChart
                    sparklineData={coin.sparkline_in_7d.price}
                    color="#ec4899"
                  />
                )}
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};

export default Home;