import { useEffect } from 'react';

const useFetchCrypto = (currency, setCoins) => {
  useEffect(() => {
    const fetchMarket = async () => {
      try {
        const res = await fetch(
          `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=100&page=1&sparkline=true`
        );
        const data = await res.json();
        
        if (Array.isArray(data)) {
          setCoins(data);
        }
      } catch (err) {
        console.error("DATA_FETCH_ERROR:", err);
      }
    };

    fetchMarket(); // THIS STARTS THE DATA
  }, [currency, setCoins]);
};

export default useFetchCrypto;