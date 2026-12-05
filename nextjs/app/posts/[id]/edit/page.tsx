"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import EditPostForm from "../../../components/EditPostForm";
import type { PostDetailResponse } from "../../../types/post";
import Link from "next/link";

export default function EditPostPage() {
  // Mengambil ID Post dari URL.
  const params = useParams<{ id: string }>();
  const postId = params.id;

  // Menyimpan data Post dan kondisi halaman.
  const [post, setPost] = useState<PostDetailResponse["data"] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Mengambil data Post sebelum menampilkan form Edit.
  useEffect(() => {
    async function getPost() {
      try {
        const response = await fetch(`/api/posts/${postId}`);
        const result: PostDetailResponse = await response.json();

        // Menangani respons gagal dari API.
        if (!response.ok) {
          throw new Error(result.message || "Gagal mengambil data Post.");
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

  if (!post) {
    return <p className="p-8">Post tidak ditemukan.</p>;
  }

  // Menampilkan form Edit setelah data Post berhasil diambil.
  return (
    <main className="min-h-screen bg-base-200 p-6">
      <div className="mx-auto max-w-2xl">
        <Link href={`/posts/${postId}`} className="btn btn-ghost btn-sm mb-4">
          ← Back to Detail
        </Link>
        <h1 className="mb-6 text-3xl font-bold">Edit Post</h1>

        <EditPostForm post={post} />
      </div>
    </main>
  );
}
