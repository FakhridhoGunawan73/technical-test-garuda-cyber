import { NextRequest, NextResponse } from "next/server";

// Mengambil daftar Post dari Laravel.
export async function GET(request: NextRequest) {
  const token = request.cookies.get("auth_token")?.value;

  if (!token) {
    return NextResponse.json({ message: "Unauthenticated." }, { status: 401 });
  }

  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch {
    return NextResponse.json(
      { message: "Terjadi kesalahan pada server." },
      { status: 500 },
    );
  }
}

// Membuat Post baru melalui Laravel.
export async function POST(request: NextRequest) {
  // Mengambil token autentikasi dari HttpOnly Cookie.
  const token = request.cookies.get("auth_token")?.value;

  if (!token) {
    return NextResponse.json({ message: "Unauthenticated." }, { status: 401 });
  }

  try {
    // Mengambil data judul dan konten dari request.
    const body = await request.json();

    // Meneruskan data Post ke Laravel dengan token autentikasi.
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });

    // Mengambil respons dari Laravel.
    const data = await response.json();

    // Mengembalikan respons Laravel ke frontend.
    return NextResponse.json(data, {
      status: response.status,
    });
  } catch {
    // Menangani kesalahan ketika proses pembuatan Post gagal.
    return NextResponse.json(
      { message: "Terjadi kesalahan pada server." },
      { status: 500 },
    );
  }
}
