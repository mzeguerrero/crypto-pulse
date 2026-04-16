import { createContext, useContext, useEffect, useState } from "react";

const CryptoContext = createContext();

export const CryptoProvider = ({ children }) => {
  const [coins, setCoins] = useState([]);
  const [currency, setCurrency] = useState("usd");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCoins = async (curr) => {
    try {
      setLoading(true);
      setError(null);

      const url =
        `https://api.coingecko.com/api/v3/coins/markets` +
        `?vs_currency=${curr}` +
        `&order=market_cap_desc` +
        `&per_page=50&page=1&sparkline=true`;

      const res = await fetch(url);

      if (!res.ok) {
        throw new Error(`HTTP_ERROR_${res.status}`);
      }

      const data = await res.json();

      if (!Array.isArray(data)) {
        throw new Error("INVALID_DATA_RESPONSE");
      }

      setCoins(data);
    } catch (err) {
      console.log("FETCH_ERROR:", err.message);
      setCoins([]);
      setError("FAILED_TO_LOAD_DATA_STREAM");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoins(currency);
  }, [currency]);

  return (
    <CryptoContext.Provider
      value={{
        coins,
        currency,
        setCurrency,
        loading,
        error,
      }}
    >
      {children}
    </CryptoContext.Provider>
  );
};

export const useCrypto = () => useContext(CryptoContext);