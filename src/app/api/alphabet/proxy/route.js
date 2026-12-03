import { NextResponse } from "next/server";
import {
  STATUS,
  MESSAGES,
  SUCCESS,
  FAILURE,
} from "@/constants/responseMessages";
import { proxySVGDownloadService } from "@/services/alphabetService";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const url = decodeURIComponent(searchParams.get("url"));

    const svgData = await proxySVGDownloadService(url);

    return new NextResponse(svgData, {
      status: STATUS.OK,
      headers: {
        "Content-Type": "image/svg+xml",
        "Cache-Control": "public, max-age=86400, immutable",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET",
        "Access-Control-Allow-Headers": "Content-Type",
      },
    });
  } catch (error) {
    console.error("Proxy error:", error.message);
    return NextResponse.json({
      status: FAILURE,
      error: error.message,
    }, { status: STATUS.SERVER_ERROR });
  }
}
