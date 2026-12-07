import { NextRequest, NextResponse } from "next/server";
import { resolveMockFolder } from "@/mocks/documents";

export async function GET(request: NextRequest) {
  const pathParam = request.nextUrl.searchParams.get("path") || "";
  const segments = pathParam
    .split("/")
    .map((s) => s.trim())
    .filter(Boolean);

  const data = resolveMockFolder(segments);

  if (data.notFound) {
    return NextResponse.json(
      { success: false, message: "Folder not found", data },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    data,
    meta: {
      total: data.items.length,
      source: "mock",
      timestamp: new Date().toISOString(),
    },
  });
}
