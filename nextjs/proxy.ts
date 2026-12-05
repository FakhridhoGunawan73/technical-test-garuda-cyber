import { NextRequest, NextResponse } from "next/server";

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Menentukan jenis halaman yang sedang diakses.
  const isGuestRoute = pathname === "/login" || pathname === "/register";
  const isProtectedRoute =
    pathname.startsWith("/dashboard") || pathname.startsWith("/posts");

  // Mengambil token autentikasi dari HttpOnly Cookie.
  const token = request.cookies.get("auth_token")?.value;

  // Jika belum login, hanya izinkan akses ke halaman Guest.
  if (!token) {
    if (isProtectedRoute) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    return NextResponse.next();
  }

  try {
    // Meminta Laravel memvalidasi token autentikasi.
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    // Jika token valid, arahkan pengguna dari Login/Register ke Dashboard.
    if (response.ok) {
      if (isGuestRoute) {
        return NextResponse.redirect(new URL("/posts", request.url));
      }

      return NextResponse.next();
    }

    // Jika token tidak valid, hapus cookie autentikasi.
    const nextResponse = isProtectedRoute
      ? NextResponse.redirect(new URL("/login", request.url))
      : NextResponse.next();

    nextResponse.cookies.delete("auth_token");

    return nextResponse;
  } catch {
    return NextResponse.json(
      { message: "Tidak dapat memvalidasi autentikasi." },
      { status: 503 },
    );
  }
}

export const config = {
  matcher: ["/dashboard/:path*", "/posts/:path*", "/login", "/register"],
};
