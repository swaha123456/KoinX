// Simulates fetching real ledger details and capital gain snapshots
export const fetchHoldings = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          coin: "BTC",
          coinName: "Bitcoin",
          logo: "https://assets.coingecko.com/coins/images/1/small/bitcoin.png",
          totalHolding: 0.63776,
          averageBuyPrice: 86603.0,
          currentPrice: 85320.15,
          stcg: { gain: -1200.0 },
          ltcg: { gain: 2400.0 },
        },
        {
          coin: "ETH",
          coinName: "Ethereum",
          logo: "https://assets.coingecko.com/coins/images/279/small/ethereum.png",
          totalHolding: 5.6736,
          averageBuyPrice: 1530.25,
          currentPrice: 1642.15,
          stcg: { gain: -2343.0 },
          ltcg: { gain: 8239.29 },
        },
        {
          coin: "USDT",
          coinName: "Tether",
          logo: "https://assets.coingecko.com/coins/images/325/small/tether.png",
          totalHolding: 3096.54,
          averageBuyPrice: 1.0,
          currentPrice: 1.0,
          stcg: { gain: 0.0 },
          ltcg: { gain: 0.0 },
        },
        {
          coin: "MATIC",
          coinName: "Polygon",
          logo: "https://assets.coingecko.com/coins/images/4713/small/polygon.png",
          totalHolding: 2210.0,
          averageBuyPrice: 2.55,
          currentPrice: 2.11,
          stcg: { gain: -972.5 },
          ltcg: { gain: 0.0 },
        },
        {
          coin: "SOL",
          coinName: "Solana",
          logo: "https://assets.coingecko.com/coins/images/4128/small/solana.png",
          totalHolding: 45.2,
          averageBuyPrice: 162.0,
          currentPrice: 148.5,
          stcg: { gain: -610.2 },
          ltcg: { gain: 1120.0 },
        },
      ]);
    }, 400); // Small delay to show the loading screen beautifully
  });
};

export const fetchCapitalGains = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        capitalGains: {
          stcg: { profits: 1540, losses: 743 },
          ltcg: { profits: 1200, losses: 650 },
        },
      });
    }, 300);
  });
};
