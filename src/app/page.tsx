"use client";

import { differenceInCalendarDays, differenceInWeeks, format } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  dates,
  plural,
  serif,
  sizes,
  TOTAL_DAYS,
  TOTAL_WEEKS,
  trimester,
  usgDueDate,
  usgStart,
} from "@/lib/pregnancy";

export default function Home() {
  const [ready, setReady] = useState(false);
  const [elapsedWeeks, setElapsedWeeks] = useState(0);
  const [usgElapsedDays, setUsgElapsedDays] = useState(0);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const weeks = Math.max(0, differenceInWeeks(now, new Date(dates.start)));
      setElapsedWeeks(Math.min(weeks, TOTAL_WEEKS));

      const days = Math.max(0, differenceInCalendarDays(now, usgStart));
      setUsgElapsedDays(Math.min(days, TOTAL_DAYS));
      setReady(true);
    };

    update();
    const interval = setInterval(update, 1000 * 60);

    return () => clearInterval(interval);
  }, []);

  const remainingWeeks = TOTAL_WEEKS - elapsedWeeks;
  const weeks = Math.floor(usgElapsedDays / 7);
  const days = usgElapsedDays % 7;
  const daysLeft = TOTAL_DAYS - usgElapsedDays;
  const progress = (usgElapsedDays / TOTAL_DAYS) * 100;
  const size = sizes[Math.max(4, weeks)];

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-14 px-5 pb-28 pt-16">
      <div>
        <h1 className="text-5xl p-6">
          J<span className="opacity-50">yoti</span>
          <br />S<span className="opacity-50">ameer</span>
        </h1>
      </div>

      <section
        className={`w-full max-w-md rounded-[2rem] bg-white/60 shadow-[0_20px_60px_-20px_rgba(219,112,147,0.35)] ring-1 ring-pink-100 backdrop-blur px-7 py-9 text-center transition-opacity duration-700 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="mx-auto -mt-24 mb-5 h-28 w-28 overflow-hidden rounded-full bg-white shadow-[0_10px_30px_-10px_rgba(219,112,147,0.5)] ring-4 ring-pink-100">
          <Image
            src="/logo.png"
            alt="Our little one"
            width={112}
            height={112}
            priority
            className="h-full w-full scale-125 object-cover"
          />
        </div>

        <p className="text-sm font-semibold tracking-wide text-pink-400">
          Our little one is
        </p>

        <p className={`${serif.className} mt-2 text-5xl font-semibold`}>
          {weeks}
          <span className="text-2xl font-normal opacity-60"> weeks</span>
          {days > 0 && (
            <>
              {" "}
              {days}
              <span className="text-2xl font-normal opacity-60">
                {" "}
                {days === 1 ? "day" : "days"}
              </span>
            </>
          )}
        </p>

        {size && (
          <p className="mt-4 text-base opacity-80">
            about the size of {size[0]}{" "}
            <span className="text-xl">{size[1]}</span>
          </p>
        )}

        <div className="mt-9">
          <div className="relative h-2.5 rounded-full bg-pink-100">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-pink-200 to-pink-400 transition-[width] duration-1000"
              style={{ width: `${progress}%` }}
            />
            <span
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 text-lg animate-heartbeat"
              style={{ left: `${progress}%` }}
            >
              💗
            </span>
          </div>
          <div className="mt-3 flex justify-between text-xs opacity-50">
            <span>Day one</span>
            <span>{trimester(weeks)}</span>
            <span>Hello, baby</span>
          </div>
        </div>

        <div className="mt-8 border-t border-pink-100 pt-6">
          <p className={`${serif.className} text-lg italic`}>
            {daysLeft > 0
              ? `${plural(daysLeft, "day")} until we meet`
              : "Any day now 💕"}
          </p>
          <p className="mt-1 text-sm opacity-50">
            Due {format(usgDueDate, "d MMMM yyyy")}
          </p>
        </div>
      </section>

      <p
        className={`text-sm opacity-50 transition-opacity duration-700 ${
          ready ? "" : "opacity-0"
        }`}
      >
        {plural(elapsedWeeks, "week")} together · {remainingWeeks} to go
      </p>

      <Link
        href="/journey"
        className="fixed bottom-6 right-6 flex items-center gap-2 rounded-full bg-pink-400 py-3.5 pl-4 pr-5 text-sm font-semibold text-white shadow-[0_12px_30px_-8px_rgba(219,112,147,0.7)] transition hover:-translate-y-0.5 hover:bg-pink-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-400"
      >
        <span aria-hidden className="text-lg leading-none brightness-0 invert">
          👣
        </span>
        Our journey
      </Link>
    </main>
  );
}
