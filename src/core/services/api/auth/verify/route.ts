import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get("auth-token");

    if (!token) {
      return NextResponse.json({
        authenticated: false,
        user: null,
      });
    }

    return NextResponse.json({
      authenticated: true,
      user: {
        // Add basic user info if available
        id: "1",
        username: "user",
      },
    });
  } catch (error) {
    console.error("Error verifying token:", error);
    return NextResponse.json({
      authenticated: false,
      user: null,
    });
  }
}
