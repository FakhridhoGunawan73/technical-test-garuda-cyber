"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

export default function DashboardPage() {
  const router = useRouter();

  async function handleLogout() {
    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Logout gagal.");
      }

      router.push("/login");
    } catch (error) {
      if (error instanceof Error) {
        console.error(error.message);
      } else {
        console.error("An error occurred during logout.");
      }
    }
  }

  return (
    <main className="min-h-screen bg-base-200 p-6">
      <div className="mx-auto max-w-5xl">
        {/* Navigasi utama aplikasi. */}
        <div className="navbar rounded-box bg-base-100 px-6 shadow-sm">
          <div className="flex-1">
            <h1 className="text-xl font-bold">My Dashboard</h1>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/posts" className="btn btn-primary btn-sm">
              All Posts
            </Link>

            <button onClick={handleLogout} className="btn btn-error btn-sm">
              Logout
            </button>
          </div>
        </div>

        <section className="mt-8 rounded-box bg-base-100 p-8 shadow-sm">
          <h2 className="text-2xl font-bold">Welcome to Dashboard!</h2>

          <p className="mt-2 text-base-content/70">
            You are successfully logged in.
          </p>
        </section>
      </div>
    </main>
  );
}
