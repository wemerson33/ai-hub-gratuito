import { NextRequest, NextResponse } from "next/server";
import { filterTools, tools } from "@/lib/tools";

export function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") ?? "";
  const category = searchParams.get("category") ?? "All";

  const results = filterTools(query, category);

  return NextResponse.json({
    count: results.length,
    total: tools.length,
    query,
    category,
    results,
  });
}
