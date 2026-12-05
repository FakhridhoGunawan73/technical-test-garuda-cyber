"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PostForm() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  // Menangani proses pengiriman form ke API.
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    // Mencegah browser melakukan reload ketika form dikirim.
    event.preventDefault();

    setIsLoading(true);
    setError("");

    try {
      // Mengirim data judul dan konten ke Next.js API Route.
      const response = await fetch("/api/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          content,
        }),
      });

      // Mengambil respons dari API dalam format JSON.
      const result = await response.json();

      // Menangani respons gagal dari API.
      if (!response.ok) {
        throw new Error(result.message || "Gagal membuat Post.");
      }

      router.push("/posts");
    } catch (error) {
      // Menampilkan pesan error jika proses pembuatan Post gagal.
      setError(error instanceof Error ? error.message : "Terjadi kesalahan.");
    } finally {
      // Menghentikan loading setelah proses selesai.
      setIsLoading(false);
    }
  }
  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-box bg-base-100 p-6 shadow"
    >
      <div className="mb-4">
        <label className="mb-2 block font-medium">Judul Post</label>

        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Masukkan judul Post"
          className="input input-bordered w-full"
          required
        />
      </div>

      <div className="mb-4">
        <label className="mb-2 block font-medium">Konten Post</label>

        <textarea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Masukkan konten Post"
          className="textarea textarea-bordered w-full"
          rows={5}
          required
        />
      </div>
      {error && <p className="mb-4 text-error">{error}</p>}
      <button
        type="submit"
        className="btn btn-primary w-full"
        disabled={isLoading}
      >
        {isLoading ? "Menyimpan..." : "Buat Post"}
      </button>
    </form>
  );
}
