import { NextResponse } from "next/server";
import { mockAboutData } from "@/mocks/about";

export async function GET() {
  return NextResponse.json({
    success: true,
    data: mockAboutData,
    meta: { source: "mock", timestamp: new Date().toISOString() },
  });
}
