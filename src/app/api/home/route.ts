import { NextResponse } from "next/server";
import { mockHomeData } from "@/mocks/home";

export async function GET() {
  return NextResponse.json({
    success: true,
    data: mockHomeData,
    meta: { source: "mock", timestamp: new Date().toISOString() },
  });
}
