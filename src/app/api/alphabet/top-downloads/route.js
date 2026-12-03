import { NextResponse } from "next/server";
import Mongo_Connect from "@/lib/db";
import {
  STATUS,
  MESSAGES,
  SUCCESS,
  FAILURE,
} from "@/constants/responseMessages";
import { getTopDownloadsService } from "@/services/alphabetService";

export async function GET(request) {
  try {
    await Mongo_Connect();

    const { searchParams } = new URL(request.url);
    const limit = searchParams.get("limit") || "30";

    const topLogos = await getTopDownloadsService(Number(limit));

    return NextResponse.json({
      status: SUCCESS,
      data: topLogos,
    }, { status: STATUS.OK });
  } catch (error) {
    console.error("Error fetching top downloads:", error);
    return NextResponse.json({
      status: FAILURE,
      message: MESSAGES.INTERNAL_ERROR,
    }, { status: STATUS.SERVER_ERROR });
  }
}
