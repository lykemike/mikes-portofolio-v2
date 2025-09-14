// lib/investments.ts
export interface CryptoPrice {
  id: string; // e.g. 'bitcoin'
  name: string; // e.g. 'Bitcoin'
  symbol: string; // e.g. 'BTC'
  current_price: number; // USD
  price_change_percentage_24h: number;
}

export interface StockPrice {
  symbol: string; // e.g. '^GSPC', 'JK:BBCA'
  name: string; // e.g. 'S&P 500', 'BBCA'
  price: number;
  change_percent: number; // day pct change
}

export const FAVORITES = {
  crypto: [
    { id: "bitcoin", name: "Bitcoin", symbol: "BTC", cmcSymbol: "BTC" },
    { id: "ethereum", name: "Ethereum", symbol: "ETH", cmcSymbol: "ETH" },
    {
      id: "hyperliquid",
      name: "Hyperliquid",
      symbol: "HYPE",
      cmcSymbol: "HYPE",
    },
    { id: "solana", name: "Solana", symbol: "SOL", cmcSymbol: "SOL" },
  ],
  stocks: [
    { symbol: "^GSPC", name: "S&P 500" }, // SNP500 (S&P 500)
    { symbol: "JK:BBCA", name: "BBCA" },
    { symbol: "JK:BBRI", name: "BBRI" },
  ],
  commodities: [
    { symbol: "OANDA:XAU_USD", name: "Gold" }, // XAUUSD
  ],
} as const;
