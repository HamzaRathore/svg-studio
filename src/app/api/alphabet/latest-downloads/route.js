import { NextResponse } from "next/server";
import Mongo_Connect from "@/lib/db";
import {
  STATUS,
  MESSAGES,
  SUCCESS,
  FAILURE,
} from "@/constants/responseMessages";
import { getLatestWorldvectorsService } from "@/services/alphabetService";

export async function GET(request) {
  try {
    await Mongo_Connect();

    const url = new URL(request.url);
    const limit = parseInt(url.searchParams.get('limit') || '8', 10);
    const docs = await getLatestWorldvectorsService(limit);

    return NextResponse.json({ status: SUCCESS, data: docs }, { status: STATUS.OK });
  } catch (error) {
    console.error('Error fetching latest downloads:', error);
    return NextResponse.json({ status: FAILURE, message: MESSAGES.INTERNAL_ERROR }, { status: STATUS.SERVER_ERROR });
  }
}
