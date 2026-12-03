import { NextResponse } from "next/server";
import Mongo_Connect from "@/lib/db";
import {
  STATUS,
  MESSAGES,
  SUCCESS,
  FAILURE,
} from "@/constants/responseMessages";
import { incrementWorldvectorDownloadService } from "@/services/alphabetService";

export async function PATCH(request, { params }) {
  try {
    await Mongo_Connect();
    // `params` can be a Promise in Next.js App Router; unwrap it
    const { id } = await params;
    const updatedLogo = await incrementWorldvectorDownloadService(id);

    return NextResponse.json({
      status: SUCCESS,
      data: updatedLogo,
    }, { status: STATUS.OK });
  } catch (error) {
    console.error("Error incrementing download count:", error);
    return NextResponse.json({
      status: FAILURE,
      message: MESSAGES.INTERNAL_ERROR,
    }, { status: STATUS.SERVER_ERROR });
  }
}
