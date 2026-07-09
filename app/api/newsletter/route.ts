import { z } from "zod";
import { NextResponse } from "next/server";
import { basicRateLimit } from "@/utils/rate-limit";
import { getRequestIp } from "@/utils/security";

const schema = z.object({
  email: z.email(),
});

export async function POST(request: Request) {
  const rate = basicRateLimit(getRequestIp(request), 8, 60_000);
  if (!rate.allowed) {
    return NextResponse.json({ message: "Too many requests" }, { status: 429 });
  }

  const body = await request.json();
  const result = schema.safeParse(body);

  if (!result.success) {
    return NextResponse.json({ message: "Invalid email" }, { status: 400 });
  }

  return NextResponse.json({ message: "Subscription successful" }, { status: 201 });
}
