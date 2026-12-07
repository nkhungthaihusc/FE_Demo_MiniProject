import { NextRequest, NextResponse } from "next/server";
import { searchMockDocuments } from "@/mocks/documents";

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q") || "";
  const data = searchMockDocuments(q);

  return NextResponse.json({
    success: true,
    data,
    meta: {
      total: data.folders.length + data.files.length,
      source: "mock",
      timestamp: new Date().toISOString(),
    },
  });
}
