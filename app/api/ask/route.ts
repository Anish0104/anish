import { NextResponse } from "next/server";
import { ask } from "@/lib/ask";

export async function POST(request: Request) {
  let question = "";
  try {
    const body = (await request.json()) as { question?: unknown };
    question = typeof body.question === "string" ? body.question : "";
  } catch {
    return NextResponse.json({ status: "decline", reason: "empty" }, { status: 400 });
  }
  return NextResponse.json(ask(question));
}
