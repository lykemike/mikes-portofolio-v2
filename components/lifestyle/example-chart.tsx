"use client";

import { LabelList, Pie, PieChart } from "recharts";
import { Card, CardContent } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

export const description = "A pie chart with a label list";

const chartData = [
  { asset: "usdt", percentage: 47.13, fill: "#089696" },
  { asset: "usdc", percentage: 23.26, fill: "#2c9ad6" },
  { asset: "hype", percentage: 29.61, fill: "#0f2e2a" },
];

const chartConfig = {
  percentage: {
    label: "Percentage",
  },
  usdt: {
    label: "USDT",
    color: "#089696",
  },
  usdc: {
    label: "USDC",
    color: "#2c9ad6",
  },
  hype: {
    label: "HYPE",
    color: "#0f2e2a",
  },
} satisfies ChartConfig;

export function ChartPieLabelList() {
  return (
    <div className="max-w-xl">
      <div>
        <Card className="flex flex-col shadow-none border-none">
          <CardContent className="flex-1 pb-0">
            <ChartContainer
              config={chartConfig}
              className="[&_.recharts-text]:fill-background mx-auto aspect-square max-h-[200px]"
            >
              <PieChart>
                <ChartTooltip
                  content={
                    <ChartTooltipContent nameKey="percentage" hideLabel />
                  }
                />
                <ChartLegend content={<ChartLegendContent nameKey="asset" />} />
                <Pie data={chartData} dataKey="percentage">
                  <LabelList
                    dataKey="asset"
                    className="fill-background"
                    stroke="none"
                    fontSize={12}
                    formatter={(value: keyof typeof chartConfig) =>
                      chartConfig[value]?.label
                    }
                  />
                </Pie>
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
