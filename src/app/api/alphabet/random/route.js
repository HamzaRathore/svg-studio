import { NextResponse } from "next/server";
import Mongo_Connect from "@/lib/db";
import {
  STATUS,
  MESSAGES,
  SUCCESS,
  FAILURE,
} from "@/constants/responseMessages";
import { getRandomWorldvectorsService } from "@/services/alphabetService";

export async function GET(request) {
  try {
    await Mongo_Connect();

    const randomLogos = await getRandomWorldvectorsService();

    return NextResponse.json({
      status: SUCCESS,
      data: randomLogos,
    }, { status: STATUS.OK });
  } catch (error) {
    console.error("Error fetching random logos:", error);
    return NextResponse.json({
      status: FAILURE,
      message: MESSAGES.INTERNAL_ERROR,
    }, { status: STATUS.SERVER_ERROR });
  }
}
