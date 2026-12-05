import { NextRequest, NextResponse } from "next/server";

// Mengambil detail Post berdasarkan ID.
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  // Mengambil ID Post dari parameter URL.
  const { id } = await context.params;

  // Mengambil token autentikasi dari HttpOnly Cookie.
  const token = request.cookies.get("auth_token")?.value;

  if (!token) {
    return NextResponse.json({ message: "Unauthenticated." }, { status: 401 });
  }

  try {
    // Meminta detail Post ke Laravel berdasarkan ID.
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/posts/${id}`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      },
    );

    // Mengambil respons dari Laravel.
    const data = await response.json();

    // Mengembalikan data dan status respons Laravel.
    return NextResponse.json(data, {
      status: response.status,
    });
  } catch {
    // Menangani kesalahan ketika mengambil detail Post.
    return NextResponse.json(
      { message: "Terjadi kesalahan pada server." },
      { status: 500 },
    );
  }
}

// Memperbarui Post berdasarkan ID.
export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  // Mengambil ID Post dari parameter URL.
  const { id } = await context.params;

  // Mengambil token autentikasi dari HttpOnly Cookie.
  const token = request.cookies.get("auth_token")?.value;

  if (!token) {
    return NextResponse.json({ message: "Unauthenticated." }, { status: 401 });
  }

  try {
    // Mengambil data judul dan konten dari request.
    const body = await request.json();

    // Meneruskan perubahan Post ke Laravel.
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/posts/${id}`,
      {
        method: "PUT",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      },
    );

    // Mengambil respons dari Laravel.
    const data = await response.json();

    // Mengembalikan respons Laravel ke frontend.
    return NextResponse.json(data, {
      status: response.status,
    });
  } catch {
    // Menangani kesalahan ketika proses update Post gagal.
    return NextResponse.json(
      { message: "Terjadi kesalahan pada server." },
      { status: 500 },
    );
  }
}

// Menghapus Post berdasarkan ID.
export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  // Mengambil ID Post dari parameter URL.
  const { id } = await context.params;

  // Mengambil token autentikasi dari HttpOnly Cookie.
  const token = request.cookies.get("auth_token")?.value;

  if (!token) {
    return NextResponse.json({ message: "Unauthenticated." }, { status: 401 });
  }

  try {
    // Meminta Laravel menghapus Post berdasarkan ID.
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/posts/${id}`,
      {
        method: "DELETE",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      },
    );

    // Mengambil respons dari Laravel.
    const data = await response.json();

    // Mengembalikan respons Laravel ke frontend.
    return NextResponse.json(data, {
      status: response.status,
    });
  } catch {
    // Menangani kesalahan ketika proses penghapusan gagal.
    return NextResponse.json(
      { message: "Terjadi kesalahan pada server." },
      { status: 500 },
    );
  }
}
