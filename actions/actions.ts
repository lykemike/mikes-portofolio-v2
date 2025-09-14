"use server";

import { Resend } from "resend";
import { getErrorMessage, validateString } from "@/lib/utils";
import EmailTemplate from "@/components/email-template";
import { FAVORITES, type CryptoPrice, type StockPrice } from "@/lib/investment";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendEmail = async (formData: FormData) => {
  const senderEmail = formData.get("senderEmail");
  const message = formData.get("message");

  // simple server-side validation
  if (!validateString(senderEmail, 500)) {
    return {
      error: "Invalid sender email",
    };
  }

  if (!validateString(message, 5000)) {
    return {
      error: "Invalid message",
    };
  }

  let data;

  try {
    data = await resend.emails.send({
      from: "Mike's Portfolio Contact Form <onboarding@resend.dev>",
      to: "montolalumichael@gmail.com",
      subject: "New Message from portfolio contact form",
      // reply_to: senderEmail as string,
      react: EmailTemplate({
        senderEmail: senderEmail as string,
        message: message as string,
      }),
    });
  } catch (error: unknown) {
    return {
      error: getErrorMessage(error),
    };
  }

  return {
    data,
  };
};

// // lib/actions/crypto.ts
// import { revalidatePath } from "next/cache";

// export interface CryptoData {
//   id: string;
//   symbol: string;
//   name: string;
//   current_price: number;
//   price_change_percentage_24h: number;
//   market_cap: number;
//   total_volume: number;
//   last_updated: string;
// }

// const CRYPTO_IDS = "bitcoin,ethereum,solana,hyperliquid,tether,usd-coin";

// export async function getCryptoData(): Promise<{
//   data: CryptoData[] | null;
//   error: string | null;
//   lastUpdate: string;
// }> {
//   try {
//     const response = await fetch(
//       `https://api.coingecko.com/api/v3/coins/markets?ids=${CRYPTO_IDS}&vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false&price_change_percentage=24h`,
//       {
//         next: { revalidate: 30 }, // Cache for 30 seconds
//       }
//     );

//     if (!response.ok) {
//       throw new Error("Failed to fetch crypto data");
//     }

//     const data = await response.json();

//     return {
//       data,
//       error: null,
//       lastUpdate: new Date().toISOString(),
//     };
//   } catch (error) {
//     return {
//       data: null,
//       error: error instanceof Error ? error.message : "Unknown error",
//       lastUpdate: new Date().toISOString(),
//     };
//   }
// }

// export async function refreshCryptoData() {
//   revalidatePath("/");
// }

// /////////////////////////////////////

// import { unstable_cache } from "next/cache";

// // Types
// interface RateLimitBucket {
//   count: number;
//   resetTime: number;
// }

// export interface CryptoPrice {
//   id: string;
//   name: string;
//   symbol: string;
//   current_price: number;
//   price_change_percentage_24h: number;
// }

// export interface StockPrice {
//   symbol: string;
//   name: string;
//   price: number;
//   change_percent: number;
// }

// export interface AllPrices {
//   crypto: CryptoPrice[];
//   stocks: StockPrice[];
//   commodities: StockPrice[];
// }

// // API Response Types
// interface CoinMarketCapResponse {
//   data: Record<
//     string,
//     {
//       name: string;
//       symbol: string;
//       quote: {
//         USD: {
//           price: number;
//           percent_change_24h: number;
//         };
//       };
//     }
//   >;
// }

// interface FinnhubQuoteResponse {
//   c: number; // current price
//   dp: number; // daily percent change
// }

// // Configuration
// const CONFIG = {
//   RATE_LIMITS: {
//     CMC_MAX_REQUESTS: 25,
//     CMC_WINDOW_MS: 60_000,
//     FINNHUB_MAX_REQUESTS: 50,
//     FINNHUB_WINDOW_MS: 60_000,
//   },
//   TIMEOUTS: {
//     DEFAULT_MS: 8_000,
//     DEFAULT_RETRIES: 1,
//     RETRY_DELAY_BASE: 250,
//   },
//   CACHE: {
//     CRYPTO_TTL: 10, // seconds
//     STOCKS_TTL: 20, // seconds
//     COMMODITIES_TTL: 20, // seconds
//   },
// } as const;

// // Global rate limiter (persists across requests in the same process)
// const rateLimitStore = new Map<string, RateLimitBucket>();

// // Utility Functions
// function checkRateLimit(
//   key: string,
//   maxRequests: number,
//   windowMs: number
// ): boolean {
//   const now = Date.now();
//   const bucket = rateLimitStore.get(key);

//   // Create new bucket or reset expired bucket
//   if (!bucket || now > bucket.resetTime) {
//     rateLimitStore.set(key, {
//       count: 1,
//       resetTime: now + windowMs,
//     });
//     return true;
//   }

//   // Check if limit exceeded
//   if (bucket.count >= maxRequests) {
//     return false;
//   }

//   // Increment counter
//   bucket.count++;
//   return true;
// }

// async function fetchWithRetry<T>(
//   url: string,
//   options: RequestInit & { retries?: number } = {}
// ): Promise<T> {
//   const { retries = CONFIG.TIMEOUTS.DEFAULT_RETRIES, ...fetchOptions } =
//     options;
//   let lastError: Error;

//   for (let attempt = 0; attempt <= retries; attempt++) {
//     const controller = new AbortController();
//     const timeoutId = setTimeout(
//       () => controller.abort(),
//       CONFIG.TIMEOUTS.DEFAULT_MS
//     );

//     try {
//       const response = await fetch(url, {
//         ...fetchOptions,
//         signal: controller.signal,
//       });

//       clearTimeout(timeoutId);

//       if (!response.ok) {
//         throw new Error(`HTTP ${response.status}: ${response.statusText}`);
//       }

//       return (await response.json()) as T;
//     } catch (error) {
//       clearTimeout(timeoutId);
//       lastError = error instanceof Error ? error : new Error(String(error));

//       // Don't retry on the last attempt
//       if (attempt === retries) break;

//       // Exponential backoff delay
//       const delayMs = CONFIG.TIMEOUTS.RETRY_DELAY_BASE * (attempt + 1);
//       await new Promise((resolve) => setTimeout(resolve, delayMs));
//     }
//   }

//   throw new Error(
//     `Request failed after ${retries + 1} attempts: ${lastError!.message}`
//   );
// }

// function validateEnvironmentVariables() {
//   const cmcApiKey = process.env.CMC_API_KEY;
//   const finnhubApiKey = process.env.FINNHUB_API_KEY;

//   if (!cmcApiKey) {
//     throw new Error("CMC_API_KEY environment variable is required");
//   }
//   if (!finnhubApiKey) {
//     throw new Error("FINNHUB_API_KEY environment variable is required");
//   }

//   return { cmcApiKey, finnhubApiKey };
// }

// // Core API Functions
// async function fetchCryptoPricesUncached(): Promise<CryptoPrice[]> {
//   const { cmcApiKey } = validateEnvironmentVariables();

//   // Rate limiting
//   if (
//     !checkRateLimit(
//       "cmc_quotes_latest",
//       CONFIG.RATE_LIMITS.CMC_MAX_REQUESTS,
//       CONFIG.RATE_LIMITS.CMC_WINDOW_MS
//     )
//   ) {
//     throw new Error("Rate limit exceeded for CoinMarketCap API");
//   }

//   // Build request URL
//   const symbols = FAVORITES.crypto.map((crypto) => crypto.cmcSymbol).join(",");
//   const url = `https://pro-api.coinmarketcap.com/v1/cryptocurrency/quotes/latest?symbol=${encodeURIComponent(symbols)}`;

//   // Fetch data
//   const response = await fetchWithRetry<CoinMarketCapResponse>(url, {
//     headers: {
//       "X-CMC_PRO_API_KEY": cmcApiKey,
//       Accept: "application/json",
//     },
//   });

//   // Transform response to our format
//   return FAVORITES.crypto.map((crypto) => {
//     const marketData = response.data[crypto.cmcSymbol];
//     const usdQuote = marketData?.quote?.USD;

//     return {
//       id: crypto.id,
//       name: crypto.name,
//       symbol: crypto.symbol,
//       current_price: usdQuote?.price ?? 0,
//       price_change_percentage_24h: usdQuote?.percent_change_24h ?? 0,
//     };
//   });
// }

// async function fetchStockPricesUncached(): Promise<StockPrice[]> {
//   const { finnhubApiKey } = validateEnvironmentVariables();

//   // Rate limiting
//   if (
//     !checkRateLimit(
//       "finnhub_stocks",
//       CONFIG.RATE_LIMITS.FINNHUB_MAX_REQUESTS,
//       CONFIG.RATE_LIMITS.FINNHUB_WINDOW_MS
//     )
//   ) {
//     throw new Error("Rate limit exceeded for Finnhub API");
//   }

//   // Fetch all stock quotes in parallel
//   const stockPromises = FAVORITES.stocks.map(async (stock) => {
//     const url = `https://finnhub.io/api/v1/quote?symbol=${encodeURIComponent(stock.symbol)}&token=${finnhubApiKey}`;

//     const quote = await fetchWithRetry<FinnhubQuoteResponse>(url);

//     return {
//       symbol: stock.symbol,
//       name: stock.name,
//       price: Number(quote.c ?? 0),
//       change_percent: Number(quote.dp ?? 0),
//     };
//   });

//   return Promise.all(stockPromises);
// }

// async function fetchCommodityPricesUncached(): Promise<StockPrice[]> {
//   const { finnhubApiKey } = validateEnvironmentVariables();

//   // Rate limiting
//   if (
//     !checkRateLimit(
//       "finnhub_commodities",
//       CONFIG.RATE_LIMITS.FINNHUB_MAX_REQUESTS,
//       CONFIG.RATE_LIMITS.FINNHUB_WINDOW_MS
//     )
//   ) {
//     throw new Error("Rate limit exceeded for Finnhub API");
//   }

//   // Fetch all commodity quotes in parallel
//   const commodityPromises = FAVORITES.commodities.map(async (commodity) => {
//     const url = `https://finnhub.io/api/v1/quote?symbol=${encodeURIComponent(commodity.symbol)}&token=${finnhubApiKey}`;

//     const quote = await fetchWithRetry<FinnhubQuoteResponse>(url);

//     return {
//       symbol: commodity.symbol,
//       name: commodity.name,
//       price: Number(quote.c ?? 0),
//       change_percent: Number(quote.dp ?? 0),
//     };
//   });

//   return Promise.all(commodityPromises);
// }

// // Cached versions using Next.js unstable_cache
// const getCryptoPricesCache = unstable_cache(
//   fetchCryptoPricesUncached,
//   ["crypto-prices"],
//   {
//     revalidate: CONFIG.CACHE.CRYPTO_TTL,
//     tags: ["crypto-prices"],
//   }
// );

// const getStockPricesCache = unstable_cache(
//   fetchStockPricesUncached,
//   ["stock-prices"],
//   {
//     revalidate: CONFIG.CACHE.STOCKS_TTL,
//     tags: ["stock-prices"],
//   }
// );

// const getCommodityPricesCache = unstable_cache(
//   fetchCommodityPricesUncached,
//   ["commodity-prices"],
//   {
//     revalidate: CONFIG.CACHE.COMMODITIES_TTL,
//     tags: ["commodity-prices"],
//   }
// );

// // Public Server Actions
// export async function getCryptoPrices(): Promise<CryptoPrice[]> {
//   try {
//     return await getCryptoPricesCache();
//   } catch (error) {
//     console.error("Failed to fetch crypto prices:", error);
//     throw new Error("Unable to fetch cryptocurrency prices at this time");
//   }
// }

// export async function getStockPrices(): Promise<StockPrice[]> {
//   try {
//     return await getStockPricesCache();
//   } catch (error) {
//     console.error("Failed to fetch stock prices:", error);
//     throw new Error("Unable to fetch stock prices at this time");
//   }
// }

// export async function getCommodityPrices(): Promise<StockPrice[]> {
//   try {
//     return await getCommodityPricesCache();
//   } catch (error) {
//     console.error("Failed to fetch commodity prices:", error);
//     throw new Error("Unable to fetch commodity prices at this time");
//   }
// }

// export async function getAllFavoritePrices(): Promise<AllPrices> {
//   try {
//     const [crypto, stocks, commodities] = await Promise.all([
//       getCryptoPricesCache(),
//       getStockPricesCache(),
//       getCommodityPricesCache(),
//     ]);

//     return { crypto, stocks, commodities };
//   } catch (error) {
//     console.error("Failed to fetch all favorite prices:", error);
//     throw new Error("Unable to fetch financial data at this time");
//   }
// }

// // Cache invalidation actions (useful for manual refresh)
// export async function invalidateCryptoPrices(): Promise<void> {
//   revalidateTag("crypto-prices");
// }

// export async function invalidateStockPrices(): Promise<void> {
//   revalidateTag("stock-prices");
// }

// export async function invalidateCommodityPrices(): Promise<void> {
//   revalidateTag("commodity-prices");
// }

// export async function invalidateAllPrices(): Promise<void> {
//   revalidateTag("crypto-prices");
//   revalidateTag("stock-prices");
//   revalidateTag("commodity-prices");
// }

// // Utility action for clearing rate limits (useful for development/testing)
// export async function clearRateLimits(): Promise<void> {
//   if (process.env.NODE_ENV === "development") {
//     rateLimitStore.clear();
//   }
// }
