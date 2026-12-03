import { NextResponse } from "next/server";
import Mongo_Connect from "@/lib/db";
import Worldvectors from "@/models/Worldvectors";

export async function GET(request) {
  try {
    await Mongo_Connect();

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'ID is required' },
        { status: 400 }
      );
    }

    // Find the document by ID
    const doc = await Worldvectors.findById(id);
    if (!doc) {
      return NextResponse.json(
        { error: 'Document not found' },
        { status: 404 }
      );
    }

    // Get the first URL from pictures array (index 0)
    const svgUrl = doc.pictures && doc.pictures[0];

    if (!svgUrl) {
      return NextResponse.json(
        { error: 'Picture not found' },
        { status: 404 }
      );
    }

    // Fetch SVG from external URL (server-side, no CORS)
    const response = await fetch(svgUrl);

    if (!response.ok) {
      return NextResponse.json(
        { error: 'Failed to fetch SVG' },
        { status: response.status }
      );
    }

    const svgContent = await response.text();

    // Return SVG with proper content type
    return new NextResponse(svgContent, {
      status: 200,
      headers: {
        'Content-Type': 'image/svg+xml',
        'Cache-Control': 'public, max-age=31536000',
      },
    });
  } catch (error) {
    console.error('Error proxying SVG:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}