import { NextResponse } from "next/server";
// import Mongo_Connect from "@/lib/db";
import {
  STATUS,
  MESSAGES,
  SUCCESS,
  FAILURE,
} from "@/constants/responseMessages";
import { fetchLogosByAlphabet } from "@/services/alphabetService";

export async function GET(request) {
  try {
    // await Mongo_Connect();

    const { searchParams } = new URL(request.url);
    const alphabet = searchParams.get("alphabet");
    const page = searchParams.get("page") || "1";
    const limit = searchParams.get("limit") || "32";

    const result = await fetchLogosByAlphabet(alphabet, Number(page), Number(limit));

    return NextResponse.json({
      status: SUCCESS,
      ...result,
    }, { status: STATUS.OK });
  } catch (error) {
    console.error("Error fetching SVG logos:", error);
    return NextResponse.json({
      status: FAILURE,
      message: MESSAGES.INTERNAL_ERROR,
    }, { status: STATUS.SERVER_ERROR });
  }
}
