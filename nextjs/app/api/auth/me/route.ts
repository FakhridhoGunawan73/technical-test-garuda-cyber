import { NextRequest, NextResponse } from "next/server";

// Mengambil informasi pengguna yang sedang login.
export async function GET(request: NextRequest) {
  // Mengambil token autentikasi dari HttpOnly Cookie.
  const token = request.cookies.get("auth_token")?.value;

  if (!token) {
    return NextResponse.json({ message: "Unauthenticated." }, { status: 401 });
  }

  try {
    // Meminta informasi pengguna ke Laravel.
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    // Mengambil respons dari Laravel.
    const data = await response.json();

    // Mengembalikan data pengguna ke frontend.
    return NextResponse.json(data, {
      status: response.status,
    });
  } catch {
    // Menangani kesalahan ketika mengambil data pengguna.
    return NextResponse.json(
      { message: "Terjadi kesalahan pada server." },
      { status: 500 },
    );
  }
}
