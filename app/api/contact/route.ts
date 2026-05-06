import { contactSubmissions } from "@/lib/data";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const payload = await request.json();
  const name = String(payload?.name ?? "").trim();
  const email = String(payload?.email ?? "").trim();
  const message = String(payload?.message ?? "").trim();

  if (!name || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Please submit a valid name, email, and message." },
      { status: 400 },
    );
  }

  const entry = {
    id: crypto.randomUUID(),
    name,
    email,
    message,
    submittedAt: new Date().toISOString(),
  };

  contactSubmissions.push(entry);

  return NextResponse.json({ message: "Contact request received.", entry }, { status: 201 });
}
