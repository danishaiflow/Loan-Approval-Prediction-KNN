import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const application = await request.json();

    const backendResponse = await fetch(
      "http://127.0.0.1:8001/predict",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(application),
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
      }
    );

    const data = await backendResponse.json();

    return NextResponse.json(data, {
      status: backendResponse.status,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown connection error";

    return NextResponse.json(
      {
        detail: `Backend connection failed: ${message}`,
      },
      {
        status: 502,
      }
    );
  }
}