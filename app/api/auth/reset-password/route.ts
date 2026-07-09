import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ message: "Use Supabase reset flow from client." }, { status: 200 });
}
