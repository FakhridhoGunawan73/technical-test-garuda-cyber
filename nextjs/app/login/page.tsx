"use client";

import { useState } from "react";
import { apiRequest } from "../lib/api";
import type { LoginResponse } from "../types/auth";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin() {
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login gagal.");
      }

      // Mengarahkan pengguna ke Dashboard setelah Login berhasil.
      router.push("/dashboard");
    } catch (error) {
      if (error instanceof Error) {
        console.error(error.message);
      } else {
        console.error("Terjadi kesalahan. Silakan coba lagi.");
      }
    }
  }
  return (
    <main className="min-h-screen flex items-center justify-center bg-base-200 p-4">
      <div className="card bg-base-100 shadow-xl w-full max-w-md">
        <div className="card-body">
          <h1 className="text-2xl font-bold text-center">Welcome Back</h1>

          <p className="text-center text-base-content/60">
            Login to continue creating your posts.
          </p>

          <form
            className="space-y-4 mt-4"
            onSubmit={(event) => {
              event.preventDefault();
              handleLogin();
            }}
          >
            <div>
              <label className="label">
                <span className="label-text">Email</span>
              </label>

              <input
                type="email"
                name="email"
                required
                placeholder="Enter your email"
                className="input input-bordered w-full"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text">Password</span>
              </label>

              <input
                type="password"
                name="password"
                required
                placeholder="Enter your password"
                className="input input-bordered w-full"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary w-full">
              Login
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
