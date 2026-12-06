import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  // Mengambil token autentikasi dari HttpOnly Cookie.
  const token = request.cookies.get("auth_token")?.value;

  try {
    // Mengirim token ke Laravel agar token aktif dihapus.
    if (token) {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/logout`,
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!response.ok) {
        const data = await response.json();

        // Tetap menghapus cookie lokal meskipun Laravel mengembalikan error.
        const nextResponse = NextResponse.json(data, {
          status: response.status,
        });

        nextResponse.cookies.delete("auth_token");

        return nextResponse;
      }
    }

    // Menghapus cookie setelah proses logout.
    const nextResponse = NextResponse.json({
      message: "Logout berhasil.",
    });

    nextResponse.cookies.delete("auth_token");

    return nextResponse;
  } catch {
    // Menghapus cookie lokal jika terjadi kesalahan saat menghubungi Laravel.
    const nextResponse = NextResponse.json(
      { message: "An error occurred while logging out." },
      { status: 500 },
    );

    nextResponse.cookies.delete("auth_token");

    return nextResponse;
  }
}
