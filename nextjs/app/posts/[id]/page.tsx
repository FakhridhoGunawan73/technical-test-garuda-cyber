"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import type { PostDetailResponse, User } from "../../types/post";
import Link from "next/link";

export default function PostDetailPage() {
  // Mengambil ID Post dari URL.
  const params = useParams<{ id: string }>();
  const postId = params.id;
  const router = useRouter();

  // Menyimpan data Post dan kondisi halaman.
  const [post, setPost] = useState<PostDetailResponse["data"] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const isOwner = currentUser?.id === post?.user_id;

  // Mengambil detail Post dari Next.js API Route.
  useEffect(() => {
    async function getPost() {
      try {
        const response = await fetch(`/api/posts/${postId}`);
        const result: PostDetailResponse = await response.json();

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
    // Mengambil informasi pengguna yang sedang login.
    async function getCurrentUser() {
      try {
        const response = await fetch("/api/auth/me");

        if (!response.ok) {
          throw new Error("Gagal mengambil data pengguna.");
        }

        const result: User = await response.json();

        setCurrentUser(result);
      } catch (error) {
        console.error(error);
      }
    }

    getPost();
    getCurrentUser();
  }, [postId]);

  // Menghapus Post setelah pengguna memberikan konfirmasi.
  async function handleDelete() {
    const confirmed = window.confirm(
      "Apakah kamu yakin ingin menghapus Post ini?",
    );

    if (!confirmed) return;

    setIsDeleting(true);
    setError("");

    try {
      const response = await fetch(`/api/posts/${postId}`, {
        method: "DELETE",
      });

      // Memeriksa apakah penghapusan berhasil.
      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.message || "Gagal menghapus Post.");
      }

      // Menampilkan pesan keberhasilan.
      setSuccess("Post berhasil dihapus!");

      // Mengarahkan pengguna ke daftar Post setelah 1,5 detik.
      setTimeout(() => {
        router.push("/posts");
      }, 1500);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Terjadi kesalahan.");
      setIsDeleting(false);
    }
  }

  // Menampilkan loading selama data Post diambil.
  if (isLoading) {
    return <p className="p-8">Loading Post...</p>;
  }

  if (error && !post) {
    return <p className="p-8 text-error">{error}</p>;
  }

  if (!post) {
    return <p className="p-8">Post tidak ditemukan.</p>;
  }

  return (
    <main className="min-h-screen bg-base-200 p-6">
      <div className="mx-auto max-w-3xl">
        <Link href="/posts" className="btn btn-ghost btn-sm mb-4">
          ← Back to Posts
        </Link>
        <h1 className="mb-6 text-3xl font-bold">Post Detail</h1>
        <div className="rounded-box bg-base-100 p-8 shadow">
          <h2 className="text-3xl font-bold">{post.title}</h2>

          <div className="mt-4 text-sm text-base-content/50">
            <p>Author: {post.user.name}</p>
            <p>
              Dibuat pada:{" "}
              {new Date(post.created_at).toLocaleDateString("id-ID")}
            </p>
          </div>

          <div className="divider" />

          <p className="whitespace-pre-wrap leading-relaxed">{post.content}</p>

          {error && <p className="mt-4 text-error">{error}</p>}

          {success && (
            <p className="mt-4 font-medium text-success">{success}</p>
          )}

          {isOwner && (
            <div className="mt-6 flex gap-3">
              <Link href={`/posts/${post.id}/edit`} className="btn btn-primary">
                Edit Post
              </Link>
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="btn btn-error"
              >
                {isDeleting ? "Menghapus..." : "Delete Post"}
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
