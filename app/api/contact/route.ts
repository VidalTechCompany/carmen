import { z } from "zod";
import { NextResponse } from "next/server";
import { basicRateLimit } from "@/utils/rate-limit";
import { getRequestIp, sanitizeText } from "@/utils/security";

const schema = z.object({
  name: z.string().min(2),
  email: z.email(),
  phone: z.string().optional(),
  message: z.string().min(10),
});

export async function POST(request: Request) {
  const rate = basicRateLimit(getRequestIp(request), 12, 60_000);
  if (!rate.allowed) {
    return NextResponse.json({ message: "Too many requests" }, { status: 429 });
  }

  const body = await request.json();
  const result = schema.safeParse({
    ...body,
    name: sanitizeText(String(body.name ?? "")),
    message: sanitizeText(String(body.message ?? "")),
  });

  if (!result.success) {
    return NextResponse.json({ message: "Validation failed", errors: result.error.issues }, { status: 400 });
  }

  return NextResponse.json({ message: "Message received" }, { status: 201 });
}
