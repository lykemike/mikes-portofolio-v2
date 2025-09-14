// app/api/prices/route.ts
export const runtime = "nodejs"; // ensure process.env works

import { NextResponse } from "next/server";

/** Outbound row for your UI */
type PriceRow = {
  symbol: string; // friendly label: BTC / ETH / SNP500 / NASDAQ / DOW / GOLD
  priceUsd: number; // current price or index level
  priceIdr?: number; // unused here (kept optional for UI compatibility)
  change24hPct: number; // percentage change vs prev close
  source: "CMC" | "FINNHUB";
};

const DEFAULT_CRYPTO = ["BTC", "ETH", "SOL", "HYPE"] as const;
const DEFAULT_MARKETS = ["SNP500", "NASDAQ", "DOW", "GOLD"] as const;

/** Finnhub /quote schema (partial) */
type FinnhubQuote = {
  c?: number; // current price
  d?: number; // change
  dp?: number; // percent change
  h?: number;
  l?: number;
  o?: number;
  pc?: number; // previous close
  t?: number; // timestamp
};

/** Minimal CMC response typing for v2 quotes/latest */
type CmcQuoteUSD = {
  price: number;
  percent_change_24h?: number;
};

type CmcAsset = {
  symbol?: string;
  quote?: {
    USD?: CmcQuoteUSD;
  };
};

type CmcResponse = {
  status?: {
    error_code?: number;
    error_message?: string;
  };
  // CMC returns either a single object or an array per symbol
  data?: Record<string, CmcAsset | CmcAsset[]>;
};

/** Meta bag included in the JSON response */
type Meta = {
  crypto: string[];
  markets: string[];
  errors: Record<string, string>;
  usedProxy?: Record<string, { used: string; multiplier: number }>;
  cmcMissing?: string;
};

/** Finnhub index symbols (with caret). Choose NASDAQ variant as you prefer. */
const FINN_INDEX_MAP: Record<string, string> = {
  SNP500: "^GSPC", // S&P 500 index
  NASDAQ: "^NDX", // or "^IXIC" for Nasdaq Composite
  DOW: "^DJI", // Dow Jones Industrial Average
  GOLD: "GLD", // Not an index—ETF proxy for gold price exposure
};

/** If index quote fails, try these ETF proxies. */
const PROXY_ETF: Record<string, string> = {
  SNP500: "SPY",
  NASDAQ: "QQQ",
  DOW: "DIA",
};

/** Scale ETF to approximate the index level. */
const PROXY_MULTIPLIER: Record<string, number> = {
  SNP500: 10, // SPY ≈ S&P 500 / 10
  NASDAQ: 40, // QQQ ≈ NDX / ~40
  DOW: 100, // DIA ≈ DJIA / 100
};

function toMessage(err: unknown): string {
  if (err instanceof Error) return err.message;
  if (typeof err === "string") return err;
  try {
    return JSON.stringify(err);
  } catch {
    return "Unknown error";
  }
}

async function fetchFinnhubQuote(
  symbol: string,
  token: string
): Promise<{ ok: boolean; json: Partial<FinnhubQuote> }> {
  const r = await fetch(
    `https://finnhub.io/api/v1/quote?symbol=${encodeURIComponent(symbol)}&token=${token}`,
    { cache: "no-store" }
  );
  const j: Partial<FinnhubQuote> = await r
    .json()
    .catch(() => ({}) as Partial<FinnhubQuote>);
  return { ok: r.ok, json: j };
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const crypto = (url.searchParams.get("crypto") ?? DEFAULT_CRYPTO.join(","))
    .split(",")
    .map((s) => s.trim().toUpperCase())
    .filter(Boolean);
  const markets = (url.searchParams.get("markets") ?? DEFAULT_MARKETS.join(","))
    .split(",")
    .map((s) => s.trim().toUpperCase())
    .filter(Boolean);

  const meta: Meta = { crypto, markets, errors: {} };
  const out: PriceRow[] = [];

  // ----- CoinMarketCap (USD only) -----
  if (crypto.length) {
    try {
      const cmcKey = process.env.CMC_API_KEY ?? "";
      if (!cmcKey) throw new Error("CMC_API_KEY missing");

      const cmcRes = await fetch(
        `https://pro-api.coinmarketcap.com/v2/cryptocurrency/quotes/latest?symbol=${encodeURIComponent(
          crypto.join(",")
        )}&convert=USD`,
        { headers: { "X-CMC_PRO_API_KEY": cmcKey }, cache: "no-store" }
      );

      const cmcJson: CmcResponse = await cmcRes.json().catch(() => ({}));
      const errCode = cmcJson?.status?.error_code ?? 0;
      if (!cmcRes.ok || errCode !== 0) {
        throw new Error(
          `CMC error: HTTP ${cmcRes.status} code ${errCode} msg ${
            cmcJson?.status?.error_message ?? "unknown"
          }`
        );
      }

      // Normalize: cmcJson.data = { SYMBOL: [ { quote: { USD } } ] } (or object)
      const data = cmcJson.data ?? {};
      for (const sym of Object.keys(data)) {
        const arrOrObj = data[sym];
        const d: CmcAsset = Array.isArray(arrOrObj) ? arrOrObj[0] : arrOrObj;
        const qUSD = d?.quote?.USD;
        if (!qUSD) continue;

        out.push({
          symbol: sym,
          priceUsd: Number(qUSD.price),
          change24hPct: Number(qUSD.percent_change_24h ?? 0),
          source: "CMC",
        });
      }

      const missing = crypto.filter(
        (s) => !Object.prototype.hasOwnProperty.call(data, s)
      );
      if (missing.length) {
        meta.cmcMissing = `No CMC data for: ${missing.join(", ")}`;
      }
    } catch (e: unknown) {
      meta.errors.cmc = toMessage(e);
    }
  }

  // ----- Finnhub (indices + scaled proxy fallback) -----
  if (markets.length) {
    try {
      const token = process.env.FINNHUB_API_KEY ?? "";
      if (!token) throw new Error("FINNHUB_API_KEY missing");

      for (const friendly of markets) {
        const indexSym = FINN_INDEX_MAP[friendly] ?? friendly; // primary (index or GLD)
        let used = indexSym;

        let { ok, json } = await fetchFinnhubQuote(indexSym, token);
        // consider invalid if request failed OR both c and pc are missing/zero
        const invalid =
          !ok || ((!json?.c || json.c === 0) && (!json?.pc || json.pc === 0));

        // fallback to ETF proxy (and scale) if index unavailable
        if (invalid && PROXY_ETF[friendly]) {
          const proxy = PROXY_ETF[friendly];
          const p = await fetchFinnhubQuote(proxy, token);
          if (p.ok && (p.json?.c || p.json?.pc)) {
            used = proxy;
            ok = p.ok;
            json = p.json;
          }
        }

        if (!ok) {
          meta.errors[friendly] = `Finnhub quote failed for ${indexSym}`;
          continue;
        }

        let price = Number(json.c ?? 0);
        let prev = Number(json.pc ?? 0);

        // If we used a proxy ETF, scale to index level
        if (used !== indexSym && PROXY_MULTIPLIER[friendly]) {
          const m = PROXY_MULTIPLIER[friendly];
          price *= m;
          prev *= m;
          meta.usedProxy ??= {};
          meta.usedProxy[friendly] = { used, multiplier: m };
        }

        const pct = prev ? ((price - prev) / prev) * 100 : 0;

        out.push({
          symbol: friendly, // keep your friendly labels (SNP500/NASDAQ/DOW/GOLD)
          priceUsd: price,
          change24hPct: pct,
          source: "FINNHUB",
        });
      }
    } catch (e: unknown) {
      meta.errors.finnhub = toMessage(e);
    }
  }

  return NextResponse.json(
    { data: out, meta },
    { headers: { "Cache-Control": "no-store" } }
  );
}
