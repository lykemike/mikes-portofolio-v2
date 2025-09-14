import { Card, CardContent } from "@/components/ui/card";
import GlobeComponent from "../globe";
import Link from "next/link";
import Image from "next/image";

export function AviationSection() {
  return (
    <>
      <div className="col-span-4 mb-2 mt-6">
        <h2 className="text-2xl font-semibold text-foreground mb-1">
          Aviation & Travel
        </h2>
        <p className="text-sm text-muted-foreground">
          Exploring the world and aviation passion
        </p>
      </div>

      {/* Travel Map */}
      <Card
        className="col-span-4 md:col-span-2 relative overflow-hidden shadow-none
          border border-gray-400 hover:border-red-500 transition-colors duration-300 group"
      >
        <Link href="/travel">
          <CardContent className="p-6 relative z-10">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-black mb-1">
                  Countries I visited
                </h3>
                <p className="text-sm text-black">My travel adventures</p>
              </div>
              <div className="text-black">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="transition-all duration-300 group-hover:stroke-red-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                >
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </div>
            </div>
          </CardContent>

          <div className="absolute inset-0 -z-0">
            <GlobeComponent />
          </div>

          <div className="absolute inset-0 bg-black/20 -z-0"></div>
        </Link>
      </Card>

      {/* Favorite Aircraft */}

      <Card
        className="col-span-4 md:col-span-2 relative overflow-hidden shadow-none
          border border-gray-400"
      >
        <CardContent className="p-6 relative z-10 flex items-start">
          <div className="h-32">
            <h3 className="text-lg font-semibold text-white mb-1">
              Favorite Aircraft
            </h3>
            <p className="text-white text-sm">Airbus A330-300</p>
          </div>
        </CardContent>

        <div className="absolute inset-0 -z-0">
          <div className="relative w-full h-full">
            <Image
              src="/lifestyle/a330-1.jpg"
              alt="Airbus A330-300"
              fill
              className="object-cover"
              sizes="(min-width: 768px) 50vw, 100vw"
              priority={false}
            />
          </div>
        </div>

        <div className="absolute inset-0 -z-0"></div>
      </Card>
    </>
  );
}
