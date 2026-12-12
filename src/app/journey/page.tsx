"use client";

import { differenceInCalendarDays, format } from "date-fns";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  FIRST_WEEK,
  milestones,
  ourMoments,
  serif,
  sizes,
  TOTAL_DAYS,
  TOTAL_WEEKS,
  trimester,
  usgStart,
  weekStart,
} from "@/lib/pregnancy";

const weeks = Array.from(
  { length: TOTAL_WEEKS - FIRST_WEEK + 1 },
  (_, i) => FIRST_WEEK + i,
);

export default function Journey() {
  const [current, setCurrent] = useState<number | null>(null);
  const currentRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const update = () => {
      const days = differenceInCalendarDays(new Date(), usgStart);
      setCurrent(Math.floor(Math.min(Math.max(days, 0), TOTAL_DAYS) / 7));
    };

    update();
    const interval = setInterval(update, 1000 * 60);

    return () => clearInterval(interval);
  }, []);

  const ready = current !== null;

  useEffect(() => {
    if (!ready) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;
    currentRef.current?.scrollIntoView({
      block: "center",
      behavior: smooth ? "smooth" : "auto",
    });
  }, [ready]);

  return (
    <main className="mx-auto min-h-screen max-w-lg px-5 pb-24 pt-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 -ml-3 text-sm font-medium text-pink-400 transition hover:bg-pink-100/70"
      >
        <span aria-hidden>←</span> Home
      </Link>

      <header className="mt-6 text-center">
        <h1 className={`${serif.className} text-4xl font-semibold`}>
          Our journey
        </h1>
        <p className="mt-2 text-sm opacity-60">
          Week by week, from a poppy seed to a pumpkin
        </p>
      </header>

      <div
        className={`relative mt-12 transition-opacity duration-700 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      >
        <div
          aria-hidden
          className="absolute bottom-3 left-[11px] top-3 w-0.5 rounded-full bg-pink-100"
        />

        <ol className="relative">
          {weeks.map((week) => {
            const state =
              current === null || week > current
                ? "future"
                : week === current
                  ? "current"
                  : "past";
            const startsTrimester =
              week === FIRST_WEEK || trimester(week) !== trimester(week - 1);
            const [sizeName, sizeEmoji] = sizes[week];
            const milestone = milestones[week];
            const moments = ourMoments[week];

            return (
              <li
                key={week}
                ref={state === "current" ? currentRef : undefined}
                aria-current={state === "current" ? "step" : undefined}
              >
                {startsTrimester && (
                  <h2
                    className={`${serif.className} relative mb-4 ml-10 pt-2 text-sm italic text-pink-400 ${
                      week === FIRST_WEEK ? "" : "mt-6"
                    }`}
                  >
                    {trimester(week)}
                  </h2>
                )}

                <div className="relative flex gap-4 pb-5">
                  <span
                    aria-hidden
                    className={`relative z-10 mt-4 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ring-4 ring-[#fdf1f5] ${
                      state === "past"
                        ? "bg-pink-300"
                        : state === "current"
                          ? "bg-pink-400"
                          : "border-2 border-pink-200 bg-[#fdf1f5]"
                    }`}
                  >
                    {state === "current" && (
                      <span className="absolute inset-0 animate-ping rounded-full bg-pink-300 opacity-60 motion-reduce:animate-none" />
                    )}
                    {state === "past" && (
                      <svg viewBox="0 0 12 12" className="h-3 w-3 text-white">
                        <path
                          d="M2.5 6.5l2.2 2.2L9.5 3.8"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </span>

                  <div
                    className={`flex-1 rounded-2xl px-5 py-4 transition ${
                      state === "current"
                        ? "bg-white/80 shadow-[0_20px_50px_-20px_rgba(219,112,147,0.45)] ring-1 ring-pink-200"
                        : state === "past"
                          ? "bg-white/50 ring-1 ring-pink-100"
                          : "opacity-60"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <p className={`${serif.className} text-lg font-semibold`}>
                        Week {week}
                      </p>
                      <p className="text-xs opacity-50">
                        {format(weekStart(week), "d MMM yyyy")}
                      </p>
                    </div>

                    {state === "current" && (
                      <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-pink-400">
                        We are here
                      </p>
                    )}

                    <p className="mt-2 text-sm">
                      <span className="mr-1.5 text-lg">{sizeEmoji}</span>
                      about the size of {sizeName}
                    </p>

                    {milestone && (
                      <p className="mt-1.5 text-sm opacity-70">{milestone}</p>
                    )}

                    {moments?.map((moment) => (
                      <p
                        key={moment}
                        className="mr-2 mt-3 inline-flex items-center gap-1.5 rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-500"
                      >
                        <span aria-hidden>💗</span>
                        {moment}
                      </p>
                    ))}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </main>
  );
}
