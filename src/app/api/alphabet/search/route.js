import { NextResponse } from "next/server";
import Mongo_Connect from "@/lib/db";
import {
  STATUS,
  MESSAGES,
  SUCCESS,
  FAILURE,
} from "@/constants/responseMessages";
import { searchAlphabets } from "@/services/alphabetService";

export async function GET(request) {
  try {
    await Mongo_Connect();

    const { searchParams } = new URL(request.url);
    const name = searchParams.get("name");
    const logo_url = searchParams.get("logo_url");
    const limit = searchParams.get("limit") || "100";

    const result = await searchAlphabets({ name, logo_url, limit: Number(limit) });

    return NextResponse.json({
      status: SUCCESS,
      data: result,
    }, { status: STATUS.OK });
  } catch (error) {
    console.error("Error searching alphabets:", error);
    return NextResponse.json({
      status: FAILURE,
      message: MESSAGES.INTERNAL_ERROR,
    }, { status: STATUS.SERVER_ERROR });
  }
}
