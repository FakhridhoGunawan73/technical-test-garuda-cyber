import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    // Mengambil data email dan password dari request Login.
    const body = await request.json();

    // Meneruskan data Login ke Laravel untuk diperiksa.
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/login`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    // Jika Login gagal, teruskan pesan error dari Laravel ke frontend.
    if (!response.ok) {
      return NextResponse.json(data, {
        status: response.status,
      });
    }

    // Mengirim informasi pengguna ke frontend tanpa menyertakan token.
    const nextResponse = NextResponse.json({
      message: data.message,
      data: {
        user: data.data.user,
      },
    });

    // Menyimpan token Sanctum dalam HttpOnly Cookie agar tidak bisa
    // dibaca langsung oleh JavaScript di browser.
    nextResponse.cookies.set("auth_token", data.data.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return nextResponse;
  } catch {
    // Menangani kesalahan yang terjadi saat proses Login di server.
    return NextResponse.json(
      { message: "A server error occurred." },
      { status: 500 },
    );
  }
}
