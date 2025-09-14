"use client";

import { QueryClient } from "@tanstack/react-query";

let client: QueryClient | null = null;

export function getQueryClient() {
  if (!client) {
    client = new QueryClient({
      defaultOptions: {
        queries: {
          // sensible defaults for live prices
          staleTime: 2000,
          refetchOnWindowFocus: false,
          retry: 2,
          retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 8000),
        },
      },
    });
  }
  return client;
}
