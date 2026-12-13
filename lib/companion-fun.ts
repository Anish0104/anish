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
