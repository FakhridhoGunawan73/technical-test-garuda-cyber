"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Post } from "../types/post";

type EditPostFormProps = {
  post: Post;
};

export default function EditPostForm({ post }: EditPostFormProps) {
  // Mengatur navigasi setelah Post berhasil diperbarui.
  const router = useRouter();

  // Menyimpan judul dan konten Post yang akan diedit.
  const [title, setTitle] = useState(post.title);
  const [content, setContent] = useState(post.content);

  // Mengatur kondisi loading dan menyimpan pesan error.
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Menangani proses pengiriman perubahan Post.
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsLoading(true);
    setError("");

    try {
      // Mengirim perubahan Post ke Next.js API Route.
      const response = await fetch(`/api/posts/${post.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          content,
        }),
      });

      // Mengambil respons dari API.
      const result = await response.json();

      // Menangani respons gagal dari API.
      if (!response.ok) {
        throw new Error(result.message || "Gagal memperbarui Post.");
      }

      // Mengarahkan pengguna ke halaman detail setelah berhasil.
      router.push(`/posts/${post.id}`);
    } catch (error) {
      // Menampilkan pesan error jika proses update gagal.
      setError(error instanceof Error ? error.message : "Terjadi kesalahan.");
    } finally {
      // Menghentikan loading setelah proses selesai.
      setIsLoading(false);
    }
  }

  // Menampilkan form untuk mengedit judul dan konten Post.
  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-box bg-base-100 p-6 shadow"
    >
      {/* Input untuk mengubah judul Post. */}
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

      {/* Textarea untuk mengubah konten Post. */}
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

      {/* Menampilkan pesan error jika terjadi kegagalan. */}
      {error && <p className="mb-4 text-error">{error}</p>}

      {/* Tombol submit yang dinonaktifkan selama proses update. */}
      <button
        type="submit"
        className="btn btn-primary w-full"
        disabled={isLoading}
      >
        {isLoading ? "Menyimpan..." : "Simpan Perubahan"}
      </button>
    </form>
  );
}
