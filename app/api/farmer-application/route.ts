import { NextResponse } from "next/server";
import { basicRateLimit } from "@/utils/rate-limit";
import { getRequestIp } from "@/utils/security";

const MAX_SIZE = 5 * 1024 * 1024;

export async function POST(request: Request) {
  const rate = basicRateLimit(getRequestIp(request), 6, 60_000);
  if (!rate.allowed) {
    return NextResponse.json({ message: "Too many requests" }, { status: 429 });
  }

  const data = await request.formData();
  const name = data.get("name");
  const document = data.get("document") as File | null;

  if (!name || !document) {
    return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
  }

  if (document.size > MAX_SIZE) {
    return NextResponse.json({ message: "Document exceeds 5MB" }, { status: 400 });
  }

  return NextResponse.json({ message: "Application submitted" }, { status: 201 });
}
