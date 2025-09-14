"use client";

import React, { useEffect, useState } from "react";
import moment from "moment-timezone";
import { Instagram, Twitter, Github } from "lucide-react";

const DateOnly = () => {
  const currentDay = moment().format("dddd");
  const currentDate = moment().format("MMMM D");

  return (
    <div className="text-neutral-800 font-semibold tracking-wider text-center">
      <div>{`It's ${currentDay}, ${currentDate}`}</div>
    </div>
  );
};

const TimeOnly = () => {
  const [currentTime, setCurrentTime] = useState(moment().format("HH:mm"));
  const hour = parseInt(currentTime.split(":")[0]);
  let status = "";
  let pingStatus = "";

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(moment().format("HH:mm"));
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  if ((hour >= 22 && hour <= 23) || (hour >= 0 && hour <= 7)) {
    status = "Sleeping 😴";
    pingStatus = "bg-red-500";
  } else if (hour > 7 && hour < 9) {
    status = "Preparing ☕";
    pingStatus = "bg-yellow-500";
  } else if (hour >= 9 && hour <= 17) {
    status = "Productive 🚀";
    pingStatus = "bg-green-500";
  } else {
    status = "Relaxing 🌓";
    pingStatus = "bg-sky-500";
  }

  return (
    <div className="flex items-center tracking-wider font-opensans text-center text-neutral-700">
      <div className={`mr-2 h-2 w-2 shrink-0 rounded-full ${pingStatus}`}>
        <div
          className={`${pingStatus} mr-2 h-2 w-2 shrink-0 animate-ping rounded-full`}
        ></div>
      </div>
      <div className="flex space-x-1">
        <p>{`${status}`}</p>
        <p>{`${currentTime} GMT +7`}</p>
      </div>
    </div>
  );
};

export default function Footer() {
  return (
    <section className="text-gray-700 bg-white border-t sm:mt-20 border-neutral-200 rounded-2xl">
      <div className="container flex flex-col items-center py-8 mx-auto px-7 max-w-7xl sm:flex-row">
        <div>
          <DateOnly />
          <TimeOnly />
        </div>
        <span className="inline-flex justify-center mt-4 space-x-5 sm:ml-auto sm:mt-0 sm:justify-start">
          <a
            href="https://instagram.com/mikekm_"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-500 hover:text-neutral-900 transition-colors"
          >
            <span className="sr-only">Instagram</span>
            <Instagram className="w-6 h-6" />
          </a>

          <a
            href="https://github.com/lykemike"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-500 hover:text-neutral-900 transition-colors"
          >
            <span className="sr-only">GitHub</span>
            <Github className="w-6 h-6" />
          </a>
        </span>
      </div>
    </section>
  );
}
