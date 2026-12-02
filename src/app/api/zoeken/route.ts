import { NextRequest, NextResponse } from "next/server";
import { searchSiteContent } from "@/sanity/lib/fetch";

export async function GET(request: NextRequest) {
  const rawQuery = request.nextUrl.searchParams.get("q") ?? "";
  const query = rawQuery.slice(0, 120);

  const result = await searchSiteContent(query, {
    standpunten: 5,
    nieuws: 6,
    leden: 4,
  });

  return NextResponse.json(result, {
    headers: {
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
}
