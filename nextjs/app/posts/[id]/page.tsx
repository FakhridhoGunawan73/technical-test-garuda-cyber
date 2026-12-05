"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import type { PostDetailResponse } from "../../types/post";

export default function PostDetailPage() {
  // Mengambil ID Post dari URL.
  const params = useParams<{ id: string }>();
  const postId = params.id;

  // Menyimpan data Post dan kondisi halaman.
  const [post, setPost] = useState<PostDetailResponse["data"] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Mengambil detail Post dari Next.js API Route.
  useEffect(() => {
    async function getPost() {
      try {
        const response = await fetch(`/api/posts/${postId}`);

        const result: PostDetailResponse = await response.json();

        // Menangani respons gagal dari API.
        if (!response.ok) {
          throw new Error(result.message || "Gagal mengambil detail Post.");
        }

        setPost(result.data);
      } catch (error) {
        setError(error instanceof Error ? error.message : "Terjadi kesalahan.");
      } finally {
        setIsLoading(false);
      }
    }

    getPost();
  }, [postId]);

  // Menampilkan loading selama data Post diambil.
  if (isLoading) {
    return <p className="p-8">Loading Post...</p>;
  }

  // Menampilkan pesan error jika Post gagal ditemukan.
  if (error) {
    return <p className="p-8 text-error">{error}</p>;
  }

  // Menampilkan detail Post setelah data berhasil diambil.
  if (!post) {
    return <p className="p-8">Post tidak ditemukan.</p>;
  }

  return (
    <main className="min-h-screen bg-base-200 p-6">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-box bg-base-100 p-8 shadow">
          <h1 className="text-3xl font-bold">{post.title}</h1>

          <div className="mt-4 text-sm text-base-content/50">
            <p>Author: {post.user.name}</p>
            <p>
              Dibuat pada:{" "}
              {new Date(post.created_at).toLocaleDateString("id-ID")}
            </p>
          </div>

          <div className="divider" />

          <p className="whitespace-pre-wrap leading-relaxed">{post.content}</p>
        </div>
      </div>
    </main>
  );
}
