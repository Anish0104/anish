import { NextResponse } from "next/server";
import { getContributionCalendar } from "@/lib/github-contributions";

export const revalidate = 3600;

/** Today in New Brunswick, as YYYY-MM-DD. */
function todayInNewYork() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date());
}

/**
 * Whether Anish pushed code today, and his current streak of days with
 * contributions (counting back from today, or from yesterday if today is
 * still empty). Read from the same public calendar as the projects page.
 */
export async function GET() {
  const calendar = await getContributionCalendar();
  if (calendar.status !== "ok") return NextResponse.json({ today: 0, streak: 0 });

  const days = calendar.weeks.flat().filter((d): d is NonNullable<typeof d> => Boolean(d));
  const byDate = new Map(days.map((d) => [d.date, d.count]));
  const today = todayInNewYork();
  const todayCount = byDate.get(today) ?? 0;

  const cursor = new Date(`${today}T12:00:00Z`);
  if (todayCount === 0) cursor.setUTCDate(cursor.getUTCDate() - 1);
  let streak = 0;
  while ((byDate.get(cursor.toISOString().slice(0, 10)) ?? 0) > 0) {
    streak += 1;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return NextResponse.json({ today: todayCount, streak });
}
