import { z } from "zod";
import { NextResponse } from "next/server";
import { basicRateLimit } from "@/utils/rate-limit";
import { getRequestIp, sanitizeText } from "@/utils/security";

const schema = z.object({
  product: z.string().min(2),
  quantity: z.string().min(1),
  company: z.string().min(2),
  email: z.email(),
});

export async function POST(request: Request) {
  const rate = basicRateLimit(getRequestIp(request), 10, 60_000);
  if (!rate.allowed) {
    return NextResponse.json({ message: "Too many requests" }, { status: 429 });
  }

  const body = await request.json();
  const result = schema.safeParse({
    ...body,
    product: sanitizeText(String(body.product ?? "")),
    quantity: sanitizeText(String(body.quantity ?? "")),
    company: sanitizeText(String(body.company ?? "")),
  });

  if (!result.success) {
    return NextResponse.json({ message: "Invalid quote request" }, { status: 400 });
  }

  return NextResponse.json({ message: "Quote request submitted" }, { status: 201 });
}
