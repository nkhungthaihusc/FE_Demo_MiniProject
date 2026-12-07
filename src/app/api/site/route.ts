import { NextResponse } from "next/server";
import { mockSiteConfig } from "@/mocks/site";

export async function GET() {
  return NextResponse.json({
    success: true,
    data: mockSiteConfig,
    meta: { source: "mock", timestamp: new Date().toISOString() },
  });
}
