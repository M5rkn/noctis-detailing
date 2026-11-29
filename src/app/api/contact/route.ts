import { NextResponse } from "next/server";
import { validateContact } from "@/lib/validation";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  if (typeof body.company === "string" && body.company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const { data, errors } = validateContact(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ message: "Validation failed.", errors }, { status: 422 });
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) {
    return NextResponse.json(
      {
        message:
          "Your request was not sent because online requests aren't connected yet. Please try again later.",
      },
      { status: 503 },
    );
  }

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...data, submittedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      console.error(`[contact] webhook responded ${response.status}`);
      return NextResponse.json(
        { message: "Our booking service didn't accept the request. Please try again in a moment." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[contact] webhook request failed", error);
    return NextResponse.json(
      { message: "Our booking service is temporarily unreachable. Please try again in a moment." },
      { status: 502 },
    );
  }
}
