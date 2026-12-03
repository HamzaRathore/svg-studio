import { NextResponse } from "next/server";
// import Mongo_Connect from "@/lib/db";
import {
  STATUS,
  MESSAGES,
  SUCCESS,
  FAILURE,
} from "@/constants/responseMessages";
import { fetchSingleLogo } from "@/services/alphabetService";

export async function GET(request, { params }) {
  try {
    // await Mongo_Connect();

    const { id } = await params;
    const result = await fetchSingleLogo(id);

    return NextResponse.json({
      status: SUCCESS,
      data: result,
    }, { status: STATUS.OK });
  } catch (error) {
    console.error("Error fetching single product:", error);
    return NextResponse.json({
      status: FAILURE,
      message: MESSAGES.INTERNAL_ERROR,
    }, { status: STATUS.SERVER_ERROR });
  }
}
