import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get("auth-token");

    if (!token) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    // این خط کد برای وریفای کردن توکن نوشتم اگر نیازش داشتیم میتونیم در صورت وجود وبسرویس ازش استفاده کنیم
    // const isValid = await verifyTokenWithBackend(token.value);

    return NextResponse.json({
      authenticated: true,
      token: token.value,
    });
  } catch (error) {
    console.error("Error verifying token:", error);
    return NextResponse.json({ authenticated: false }, { status: 500 });
  }
}
