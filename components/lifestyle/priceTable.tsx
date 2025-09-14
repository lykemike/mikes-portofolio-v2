"use client";

import { useEffect, useRef } from "react";
import { usePrices } from "@/hooks/usePrices";

export default function PriceTable() {
  const { data, isFetching, isLoading, error } = usePrices();

  const prev = useRef<Record<string, number>>({});

  useEffect(() => {
    if (!data) return;
    for (const r of data) {
      if (prev.current[r.symbol] === undefined)
        prev.current[r.symbol] = r.priceUsd;
    }
  }, [data]);

  if (error) return <div className="text-red-500">Failed to load.</div>;
  if (isLoading) return <div>Loading…</div>;

  return (
    <div className="overflow-x-auto rounded-xl border">
      <table className="w-full text-sm">
        <thead className="bg-muted">
          <tr>
            <th className="text-left p-3">Symbol</th>
            <th className="text-right p-3">Price (USD)</th>
            <th className="text-right p-3">Price (IDR)</th>
            <th className="text-right p-3">24h</th>
            <th className="text-right p-3">Src</th>
          </tr>
        </thead>
        <tbody>
          {data?.map((r) => {
            const before = prev.current[r.symbol];
            const dir =
              before == null
                ? 0
                : r.priceUsd > before
                  ? 1
                  : r.priceUsd < before
                    ? -1
                    : 0;
            prev.current[r.symbol] = r.priceUsd;

            return (
              <tr key={r.symbol} className="border-t">
                <td className="p-3 font-medium">{r.symbol}</td>
                <td
                  className={`p-3 text-right tabular-nums transition-colors ${dir > 0 ? "text-green-600" : dir < 0 ? "text-red-600" : ""}`}
                >
                  {r.priceUsd.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </td>
                <td className="p-3 text-right tabular-nums">
                  {r.priceIdr
                    ? r.priceIdr.toLocaleString("id-ID", {
                        maximumFractionDigits: 0,
                      })
                    : "—"}
                </td>
                <td
                  className={`p-3 text-right tabular-nums ${r.change24hPct >= 0 ? "text-green-600" : "text-red-600"}`}
                >
                  {r.change24hPct.toFixed(2)}%
                </td>
                <td className="p-3 text-right text-xs text-muted-foreground">
                  {r.source}
                </td>
              </tr>
            );
          })}
          <tr>
            <td
              colSpan={5}
              className="p-2 text-right text-xs text-muted-foreground"
            >
              {isFetching ? "updating…" : ""}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
