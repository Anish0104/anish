import type { CompanionState } from "@/data/companion";

/**
 * Mini Anish's extras: lines, page habits, easter eggs and weather.
 * Pure data and small helpers, no React and no DOM.
 */

/** What he likes to do when resting on a given page. */
export function routeFavorite(pathname: string): CompanionState | null {
  if (pathname === "/projects/cerevia" || pathname === "/projects/oxyflame") return "cricket";
  if (pathname.startsWith("/projects")) return "code";
  if (pathname === "/misc" || pathname === "/resume") return "read";
  if (pathname === "/about") return "barbell";
  if (pathname === "/experience") return "code";
  return null;
}

/** What he says when someone hovers a project card. */
export const PROJECT_LINES: Record<string, string> = {
  "agent-evaluation-platform": "It caught 4 of 12 runs that looked fine!",
  margin: "Hit@1 went from 77.5% to 90%!",
  cerevia: "We won 1st place with this one!",
  "semantic-search": "143% better than BM25!",
  oxyflame: "Best Use of Science at NASA Space Apps!",
  prism: "The cameras check every claim!",
  breakframe: "Five looks. Pick your favorite cut!",
  "aci-regime-shifts": "Prediction intervals that adapt!",
  "tracking-through-occlusion": "Spiking neurons remember what's hidden!",
  vouch: "AI agents, on a leash.",
  skillgap: "Mind the (skill) gap!",
  vtrack: "YOLOv8, counting cars!",
  redirectiq: "Express hit 6,991 requests a second!",
  "sunspot-transformer": "A tiny GPT for sunspots!",
};

/** A greeting that depends on the visitor's own clock. */
export function greetLine(now = new Date()): string {
  const hour = now.getHours();
  const day = now.getDay();
  const options: string[] = [];
  if (hour >= 0 && hour < 5) options.push("Shouldn't you be asleep?", "Up late too?");
  else if (hour < 9) options.push("Early bird!", "Morning! Coffee first?");
  if (day === 0 || day === 6) options.push("Hiring on a weekend? Respect.");
  if (day === 5 && hour >= 16) options.push("Happy Friday!");
  if (options.length === 0 || Math.random() < 0.3) return "Hi!";
  return options[Math.floor(Math.random() * options.length)];
}

export const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

/** New Brunswick, NJ. */
const WEATHER_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=40.4862&longitude=-74.4518&current=weather_code&timezone=America%2FNew_York";
const WEATHER_KEY = "mini-anish-weather";
const WEATHER_TTL_MS = 30 * 60 * 1000;

export type Weather = "rain" | "snow" | "clear";

/** WMO weather codes, as Open-Meteo reports them. */
export function weatherFromCode(code: number): Weather {
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82) || code >= 95) return "rain";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "snow";
  return "clear";
}

/** Current weather in New Brunswick, cached for the session. Never throws. */
export async function newBrunswickWeather(): Promise<Weather> {
  try {
    const cached = sessionStorage.getItem(WEATHER_KEY);
    if (cached) {
      const { at, weather } = JSON.parse(cached) as { at: number; weather: Weather };
      if (Date.now() - at < WEATHER_TTL_MS) return weather;
    }
  } catch {
    // No storage: fetch below.
  }
  try {
    const response = await fetch(WEATHER_URL, { cache: "no-store" });
    if (!response.ok) return "clear";
    const data = (await response.json()) as { current?: { weather_code?: number } };
    const weather = weatherFromCode(data.current?.weather_code ?? 0);
    try {
      sessionStorage.setItem(WEATHER_KEY, JSON.stringify({ at: Date.now(), weather }));
    } catch {
      // Not cached, fine.
    }
    return weather;
  } catch {
    return "clear";
  }
}

/** The visitor's choice to hide him, kept across visits. */
export const HIDDEN_KEY = "mini-anish-hidden";
export const HIDDEN_EVENT = "mini-anish-hidden-change";

export function readHidden(): boolean {
  try {
    return localStorage.getItem(HIDDEN_KEY) === "1";
  } catch {
    return false;
  }
}

export function writeHidden(hidden: boolean) {
  try {
    if (hidden) localStorage.setItem(HIDDEN_KEY, "1");
    else localStorage.removeItem(HIDDEN_KEY);
  } catch {
    // Storage blocked: still applies for this page view.
  }
  window.dispatchEvent(new CustomEvent(HIDDEN_EVENT, { detail: hidden }));
}

/* ------------------------------------------------------------------ */
/* Seasons                                                             */
/* ------------------------------------------------------------------ */

export type Season = "santa" | "newyear" | "diwali" | "gradcap" | null;

/** Diwali (Lakshmi Puja) dates, checked against published 2026–2028 calendars. */
const DIWALI = ["2026-11-08", "2027-10-29", "2028-10-17"];

/** What he wears or carries for the visitor's current date. */
export function seasonFor(now = new Date()): Season {
  const month = now.getMonth() + 1;
  const day = now.getDate();
  if ((month === 12 && day === 31) || (month === 1 && day === 1)) return "newyear";
  if (month === 12) return "santa";
  const time = now.getTime();
  for (const date of DIWALI) {
    const [y, m, d] = date.split("-").map(Number);
    const center = new Date(y, m - 1, d).getTime();
    if (Math.abs(time - center) <= 2.5 * 86400000) return "diwali";
  }
  // Graduation, May 16 2027: the cap goes on for the second half of May.
  if (now.getFullYear() === 2027 && month === 5 && day >= 10) return "gradcap";
  return null;
}

export function seasonLine(season: Season): string | null {
  if (season === "santa") return "Ho ho ho! Happy holidays!";
  if (season === "newyear") return "Happy New Year! 🎆";
  if (season === "diwali") return "Happy Diwali! 🪔";
  if (season === "gradcap") return "I graduated! 🎓";
  return null;
}

/* ------------------------------------------------------------------ */
/* Badges                                                              */
/* ------------------------------------------------------------------ */

export const BADGES = [
  { id: "explorer", name: "Explorer", hint: "Visit every page" },
  { id: "fast-bowler", name: "Fast bowler", hint: "Throw Mini Anish 5 times" },
  { id: "six", name: "Six!", hint: "Tap him three times fast" },
  { id: "konami", name: "Old school", hint: "↑↑↓↓←→←→BA" },
  { id: "night-owl", name: "Night owl", hint: "Turn the lights off" },
  { id: "curious", name: "Curious", hint: "Ask a question about my work" },
  { id: "cricketer", name: "Cricketer", hint: "Score 20 runs in the cricket game" },
] as const;

export type BadgeId = (typeof BADGES)[number]["id"];

const BADGE_KEY = "mini-anish-badges";
const COUNT_KEY = "mini-anish-counts";
const PAGES_KEY = "mini-anish-pages";
export const BADGE_EVENT = "mini-anish-badge";
export const EXPLORER_PAGES = ["/", "/about", "/projects", "/experience", "/research", "/resume", "/misc"];

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Badges just will not persist.
  }
}

export function unlockedBadges(): BadgeId[] {
  return readJSON<BadgeId[]>(BADGE_KEY, []);
}

/** Unlocks a badge once and tells the page, so the toast can show. */
export function unlockBadge(id: BadgeId) {
  const have = unlockedBadges();
  if (have.includes(id)) return;
  const next = [...have, id];
  writeJSON(BADGE_KEY, next);
  window.dispatchEvent(new CustomEvent(BADGE_EVENT, { detail: { id, all: next.length === BADGES.length } }));
}

/** Counts something (throws) and unlocks a badge at a threshold. */
export function countTowards(counter: string, threshold: number, id: BadgeId) {
  const counts = readJSON<Record<string, number>>(COUNT_KEY, {});
  counts[counter] = (counts[counter] ?? 0) + 1;
  writeJSON(COUNT_KEY, counts);
  if (counts[counter] >= threshold) unlockBadge(id);
}

/** Records a visited page and unlocks Explorer once every main page is seen. */
export function recordPage(pathname: string) {
  if (!EXPLORER_PAGES.includes(pathname)) return;
  const seen = new Set(readJSON<string[]>(PAGES_KEY, []));
  seen.add(pathname);
  writeJSON(PAGES_KEY, [...seen]);
  if (EXPLORER_PAGES.every((p) => seen.has(p))) unlockBadge("explorer");
}

/* ------------------------------------------------------------------ */
/* Events between components                                           */
/* ------------------------------------------------------------------ */

/** Fired by the project filter: which category, and where its button is. */
export const FILTER_EVENT = "mini-anish-filter";
/** Fired to open the cricket game from anywhere. */
export const GAME_EVENT = "mini-anish-game";

/* ---- Desk menu and the visitor's clock ---- */

/** Fired when a desk object is hovered: Mini Anish walks over to it. */
export const DESK_EVENT = "mini-anish-desk";

export type Daypart = "morning" | "afternoon" | "evening" | "night";

/** Same buckets as the inline script in ThemeScript. */
export function daypartFor(hour: number): Daypart {
  if (hour >= 5 && hour < 11) return "morning";
  if (hour >= 11 && hour < 17) return "afternoon";
  if (hour >= 17 && hour < 20) return "evening";
  return "night";
}

/** Between midnight and 5am Mini Anish falls asleep at his keyboard. */
export function isLateNight(hour: number): boolean {
  return hour < 5;
}

/* ---- Errands: things on the page asking Mini Anish to go somewhere ---- */

/**
 * Ask Mini Anish to go to a spot and do something there. `surface` is a
 * CompanionSurface id; he fades across to it if he is elsewhere. `docX` is a
 * document x. `say` is spoken on the way (or on arrival after a hop).
 */
export const GO_EVENT = "mini-anish-go";
export type GoErrand = {
  surface?: string;
  docX: number;
  say?: string;
  pose?: "wave" | "read" | "code" | "dance" | "idle";
  props?: ("envelope" | "resume" | "dietcoke")[];
  ms?: number;
};
export function sendMiniAnish(errand: GoErrand) {
  window.dispatchEvent(new CustomEvent(GO_EVENT, { detail: errand }));
}

/** The Q&A box: a question went in, and the answer is on screen. */
export const ASK_EVENT = "mini-anish-ask";
export type AskSignal = { phase: "start" } | { phase: "answer"; found: boolean; docX: number };
