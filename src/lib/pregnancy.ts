import { addDays, differenceInCalendarDays, format } from "date-fns";
import { Fraunces } from "next/font/google";

export const serif = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const dates = {
  start: "2026-07-01T00:00:00",
};

// Ultrasound reading: 16w 1d on 31 Oct 2026
export const usg = {
  date: "2026-10-31T00:00:00",
  weeks: 16,
  days: 1,
};

export const TOTAL_WEEKS = 40;
export const TOTAL_DAYS = TOTAL_WEEKS * 7;
export const FIRST_WEEK = 4;

export const usgStart = addDays(
  new Date(usg.date),
  -(usg.weeks * 7 + usg.days),
);
export const usgDueDate = addDays(usgStart, TOTAL_DAYS);

/** The day pregnancy week `n` (n completed weeks) begins. */
export const weekStart = (n: number) => addDays(usgStart, n * 7);

export const sizes: Record<number, [string, string]> = {
  4: ["a poppy seed", "🌱"],
  5: ["a sesame seed", "🌱"],
  6: ["a lentil", "🌱"],
  7: ["a blueberry", "🫐"],
  8: ["a raspberry", "🍓"],
  9: ["a cherry", "🍒"],
  10: ["a strawberry", "🍓"],
  11: ["a lime", "🍋"],
  12: ["a plum", "🍑"],
  13: ["a peach", "🍑"],
  14: ["a lemon", "🍋"],
  15: ["an apple", "🍎"],
  16: ["an avocado", "🥑"],
  17: ["a pomegranate", "🍎"],
  18: ["a bell pepper", "🫑"],
  19: ["a mango", "🥭"],
  20: ["a banana", "🍌"],
  21: ["a carrot", "🥕"],
  22: ["an ear of corn", "🌽"],
  23: ["a grapefruit", "🍊"],
  24: ["a cantaloupe", "🍈"],
  25: ["a cauliflower", "🥦"],
  26: ["a lettuce", "🥬"],
  27: ["a cabbage", "🥬"],
  28: ["an eggplant", "🍆"],
  29: ["a butternut squash", "🎃"],
  30: ["a cucumber", "🥒"],
  31: ["a coconut", "🥥"],
  32: ["a sweet potato", "🍠"],
  33: ["a pineapple", "🍍"],
  34: ["a melon", "🍈"],
  35: ["a honeydew", "🍈"],
  36: ["a head of romaine lettuce", "🥬"],
  37: ["a bunch of chard", "🥬"],
  38: ["a leek", "🥬"],
  39: ["a watermelon", "🍉"],
  40: ["a pumpkin", "🎃"],
};

/** Typical development milestones, by completed week. */
export const milestones: Record<number, string> = {
  4: "A tiny new life settles in",
  6: "A little heart starts to beat",
  8: "Fingers and toes begin to form",
  10: "All the vital organs are in place",
  12: "First reflexes: tiny fingers open and close",
  14: "Learning to squint, frown and smile",
  18: "Starting to hear sounds, maybe our voices",
  20: "Halfway there!",
  22: "Kicks you might start to feel",
  24: "Lungs are developing their branches",
  26: "Eyes begin to open",
  28: "Blinking, and perhaps dreaming",
  30: "The brain is growing fast",
  32: "Practising breathing",
  34: "Lungs are nearly ready",
  37: "Early term: could arrive any time now",
  39: "Full term",
  40: "Hello, baby",
};

/** Our own moments. Add new ones here with their date. */
const moments: { date: Date; label: string }[] = [
  { date: new Date("2026-08-13T00:00:00"), label: "We found out" },
  { date: new Date("2026-08-31T00:00:00"), label: "Dating scan" },
  { date: new Date("2026-09-28T00:00:00"), label: "NT/NB scan" },
  { date: new Date(usg.date), label: "Ultrasound scan" },
  { date: new Date("2026-12-01T00:00:00"), label: "Anomaly scan" },
  { date: usgDueDate, label: "Due date" },
];

/** Our own moments, grouped by completed week, labelled with date and age. */
export const ourMoments: Record<number, string[]> = {};
for (const { date, label } of moments) {
  const age = differenceInCalendarDays(date, usgStart);
  const week = Math.floor(age / 7);
  const days = age % 7;
  const text = `${label} · ${format(date, "d MMM")} · ${week}w${days ? ` ${days}d` : ""}`;
  (ourMoments[week] ??= []).push(text);
}

export const plural = (n: number, word: string) =>
  `${n} ${word}${n === 1 ? "" : "s"}`;

export const trimester = (weeks: number) =>
  weeks < 13
    ? "First trimester"
    : weeks < 27
      ? "Second trimester"
      : "Third trimester";
