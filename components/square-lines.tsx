import React from "react";
import SquareLine from "./square-line";

export default function SquareLines() {
  return (
    <div>
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute top-0 left-0 w-1/2 h-auto bg-neutral-100">
            <div className="absolute inset-0 z-30 w-full h-full pointer-events-none bg-gradient-to-tl from-white from-50% via-90% to-100% via-transparent to-transparent"></div>
            <div className="flex flex-col w-full h-full border-t border-l divide-y divide-dashed divide-neutral-300 border-neutral-300">
              <SquareLine />
              <SquareLine />
              <SquareLine />
              <SquareLine />
              <SquareLine />
              <SquareLine />
            </div>
          </div>

          <div className="absolute top-0 right-0 w-1/2 h-auto bg-neutral-100">
            <div className="absolute inset-0 z-30 w-full h-full pointer-events-none bg-gradient-to-tr from-white from-50% via-90% to-100% via-transparent to-transparent"></div>
            <div className="flex flex-col w-full h-full border-t border-l divide-y divide-dashed divide-neutral-300 border-neutral-300">
              <SquareLine />
              <SquareLine />
              <SquareLine />
              <SquareLine />
              <SquareLine />
              <SquareLine />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
