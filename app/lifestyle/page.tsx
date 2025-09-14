"use client";

import { HobbySection } from "@/components/lifestyle/hobby-section";
import { InvestmentSection } from "@/components/lifestyle/investment-section";
import { AviationSection } from "@/components/lifestyle/aviation-section";

export default function PersonalDashboard() {
  return (
    <div className="min-h-screen bg-background p-6 mt-16">
      <div className="mx-auto max-w-7xl">
        {/* <h1 className="mb-8 text-3xl font-bold text-center text-balance">
          Personal Dashboard
        </h1> */}

        <div className="grid grid-cols-4 gap-6">
          <HobbySection />
          <InvestmentSection />
          <AviationSection />
        </div>
      </div>
    </div>
  );
}
