"use client";

import type React from "react";
import { useMemo, useRef, useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChartPieLabelList } from "./example-chart";
import { usePrices } from "@/hooks/usePrices";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Image from "next/image";

// ── Types ─────────────────────────────────────────────────────────────────────
type Source = "CMC" | "FINNHUB";

interface PriceRowData {
  symbol: string;
  priceUsd: number;
  change24hPct: number;
  source: Source;
}

// ── Constants ─────────────────────────────────────────────────────────────────
const CRYPTO = ["BTC", "ETH", "SOL", "HYPE"] as const;
const MARKETS = ["SNP500", "NASDAQ", "DOW"] as const;
const ORDER = [...CRYPTO, ...MARKETS, "GOLD"];
const REFRESH_MS = 150_000; // 150s
const PICKS = [
  { symbol: "BTC", category: "Crypto", img: "/lifestyle/bitcoin.avif" },
  { symbol: "ETH", category: "Crypto", img: "/lifestyle/ethereum.avif" },
  { symbol: "SOL", category: "Crypto", img: "/lifestyle/solana.avif" },
  { symbol: "HYPE", category: "Crypto", img: "/lifestyle/hyperliquid.avif" },
  { symbol: "BGB", category: "Crypto", img: "/lifestyle/bgb.png" },
  { symbol: "SNP500", category: "Stocks", img: "/lifestyle/snp500.png" },
  { symbol: "NASDAQ", category: "Stocks", img: "/lifestyle/nasdaq.jpg" },
  { symbol: "GOLD", category: "Commodities", img: "/lifestyle/xau.png" },
] as const;

const CATEGORIES = ["Crypto", "Stocks", "Commodities"] as const;

// ── Helpers ───────────────────────────────────────────────────────────────────
const tagFor = (symbol: string, src: Source) =>
  symbol === "GOLD" ? "Commodities" : src === "CMC" ? "Crypto" : "Stocks";

const fmtUSD = (n: number) =>
  n.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

// ── Small UI bits ─────────────────────────────────────────────────────────────
function LiveDot({ active }: { active: boolean }) {
  return (
    <span className="relative flex h-2.5 w-2.5">
      <span
        className={
          active
            ? "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"
            : "absolute inline-flex h-full w-full rounded-full bg-transparent"
        }
      />
      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-emerald-400/40 drop-shadow-[0_0_6px_rgba(16,185,129,0.9)] shadow-[0_0_0_2px_rgba(16,185,129,0.15)]" />
    </span>
  );
}

function LoadingSkeletonRows({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-2">
      {/* <TableHeader /> */}
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="grid grid-cols-4 gap-4 items-center py-2">
          <span className="h-4 w-12 rounded bg-muted animate-pulse" />
          <span className="h-4 w-20 rounded bg-muted animate-pulse justify-self-end" />
          <span className="h-4 w-16 rounded bg-muted animate-pulse justify-self-end" />
          <span className="h-4 w-16 rounded bg-muted animate-pulse justify-self-end" />
        </div>
      ))}
    </div>
  );
}

function PriceRow({
  row,
  prevRef,
}: {
  row: PriceRowData;
  prevRef: React.MutableRefObject<Record<string, number>>;
}) {
  const before = prevRef.current[row.symbol];
  const dir =
    before == null
      ? 0
      : row.priceUsd > before
        ? 1
        : row.priceUsd < before
          ? -1
          : 0;
  prevRef.current[row.symbol] = row.priceUsd;

  const priceClass =
    "tabular-nums transition-colors font-mono " +
    (dir > 0 ? "text-green-600" : dir < 0 ? "text-red-600" : "text-foreground");

  const changeClass =
    "font-mono " + (row.change24hPct >= 0 ? "text-green-600" : "text-red-600");

  return (
    <TableRow className="hover:bg-muted/50">
      <TableCell className="font-medium">{row.symbol}</TableCell>
      <TableCell className={priceClass} title={`USD ${row.priceUsd}`}>
        ${fmtUSD(row.priceUsd)}
      </TableCell>
      <TableCell className={changeClass} title="24h change">
        {row.change24hPct >= 0 ? "+" : ""}
        {row.change24hPct.toFixed(2)}%
      </TableCell>
      <TableCell>
        <span className="bg-muted text-muted-foreground px-2 py-1 rounded-sm text-xs font-medium">
          {tagFor(row.symbol, row.source)}
        </span>
      </TableCell>
    </TableRow>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export function InvestmentSection() {
  const { data, isFetching, isLoading, error } = usePrices(
    CRYPTO as unknown as string[],
    MARKETS as unknown as string[],
    REFRESH_MS // use the constant so it's single-source of truth
  );

  const prev = useRef<Record<string, number>>({});
  const [remaining, setRemaining] = useState<number>(
    Math.ceil(REFRESH_MS / 1000)
  );
  const nextAtRef = useRef<number>(Date.now() + REFRESH_MS);

  // tick every second
  useEffect(() => {
    const id = setInterval(() => {
      const secs = Math.max(
        0,
        Math.ceil((nextAtRef.current - Date.now()) / 1000)
      );
      setRemaining(secs);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  // whenever a fetch kicks off, schedule the next target time
  useEffect(() => {
    if (isFetching) {
      nextAtRef.current = Date.now() + REFRESH_MS;
      setRemaining(Math.ceil(REFRESH_MS / 1000));
    }
  }, [isFetching]);

  // stable ordering to avoid flicker
  const ordered: PriceRowData[] = useMemo(() => {
    if (!data?.length) return [];
    return [...data].sort((a: PriceRowData, b: PriceRowData) => {
      const ia = ORDER.indexOf(a.symbol);
      const ib = ORDER.indexOf(b.symbol);
      return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
    });
  }, [data]);

  // picks grouped by category
  const picksByCategory = useMemo(() => {
    return CATEGORIES.map((cat) => ({
      cat,
      items: PICKS.filter((p) => p.category === cat),
    }));
  }, []);

  return (
    <>
      <div className="col-span-4 mb-2 mt-6">
        <h2 className="text-2xl font-semibold text-foreground mb-1">
          Favorite Investments
        </h2>
        <p className="text-sm text-muted-foreground">
          Portfolio tracking and market overview
        </p>
      </div>

      {/* Favorite Picks */}
      <Card className="col-span-4 md:col-span-2 lg:col-span-1 flex flex-col shadow-none">
        <CardHeader className="flex-shrink-0">
          <CardTitle className="text-xl font-bold text-foreground">
            ⭐ Top Picks
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 space-y-4">
          {picksByCategory.map(({ cat, items }) => (
            <div key={cat}>
              <h3 className="font-semibold text-foreground mb-2">{cat}</h3>
              <div className="flex flex-wrap gap-2 text-sm">
                {items.length ? (
                  items.map(({ symbol, img }) => (
                    <Badge
                      key={`${cat}-${symbol}`}
                      variant="secondary"
                      className="space-x-1"
                    >
                      <Image
                        src={img || "/placeholder.svg"}
                        alt={symbol}
                        width={20} // ≈ w-5
                        height={20} // ≈ h-5
                        className="rounded-full object-contain"
                      />
                      <span>{symbol}</span>
                    </Badge>
                  ))
                ) : (
                  <span className="text-xs text-muted-foreground">
                    No picks yet
                  </span>
                )}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Portfolio Pie / Tabs */}
      <Card className="col-span-4 md:col-span-2 lg:col-span-1 flex flex-col shadow-none">
        <CardContent className="flex-1">
          <Tabs defaultValue="crypto">
            <TabsList>
              <TabsTrigger value="crypto">Crypto</TabsTrigger>
              <TabsTrigger value="stocks">Stocks</TabsTrigger>
            </TabsList>
            <TabsContent value="crypto">
              <ChartPieLabelList />
            </TabsContent>
            <TabsContent value="stocks">
              <div className="h-64 flex items-center justify-center text-muted-foreground">
                Stock portfolio chart coming soon...
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Live Prices */}
      <Card className="col-span-4 md:col-span-4 lg:col-span-2 flex flex-col shadow-none">
        <CardHeader className="flex-shrink-0">
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl font-bold text-foreground">
              Live Prices
            </CardTitle>
            <span className="text-[10px] text-muted-foreground flex items-center gap-2">
              <LiveDot active={isFetching} />
              live
            </span>
          </div>
        </CardHeader>

        <CardContent className="flex-1 space-y-3">
          {error && (
            <div className="text-sm text-red-500 rounded-md border p-3">
              Failed to load prices.
            </div>
          )}

          {isLoading && !error && <LoadingSkeletonRows rows={5} />}

          {!isLoading && !error && (
            <>
              {ordered.length === 0 ? (
                <div className="text-sm text-muted-foreground">
                  No rows returned.
                </div>
              ) : (
                <>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Symbol</TableHead>
                        <TableHead>Price (USD)</TableHead>
                        <TableHead>24h Change</TableHead>
                        <TableHead>Source</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {ordered.map((r) => (
                        <PriceRow key={r.symbol} row={r} prevRef={prev} />
                      ))}
                    </TableBody>
                  </Table>
                  <div className="text-right text-[10px] text-muted-foreground border-t pt-2 mt-3">
                    {isFetching ? "updating…" : `next refresh in ${remaining}s`}
                  </div>
                </>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </>
  );
}
