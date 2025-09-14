import GlobeComponent from "@/components/globe";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";

export default function page() {
  return (
    <div className="relative min-h-screen">
      {/* Back button pinned top-left */}
      <Link href="/lifestyle">
        <Button className="absolute top-4 left-4 hover:cursor-pointer">
          BACK
        </Button>
      </Link>

      {/* Globe centered */}
      <div className="flex items-center justify-center min-h-screen">
        <GlobeComponent />
      </div>
    </div>
  );
}
