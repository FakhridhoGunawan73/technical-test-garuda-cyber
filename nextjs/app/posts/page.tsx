"use client";

import { useCallback, useEffect, useState } from "react";
import type { Post, PostResponse } from "../types/post";
import PostCard from "../components/PostCard";
import Link from "next/link";

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);

  // Mengambil daftar Post berdasarkan nomor halaman.
  const getPosts = useCallback(async (page: number) => {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(`/api/posts?page=${page}`);
      const result: PostResponse = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Gagal mengambil data Post.");
      }

      setPosts(result.data.data);
      setCurrentPage(result.data.current_page);
      setLastPage(result.data.last_page);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Terjadi kesalahan.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    getPosts(1);
  }, [getPosts]);

  // Berpindah ke halaman sebelumnya.
  function handlePreviousPage() {
    if (currentPage > 1) {
      getPosts(currentPage - 1);
    }
  }

  // Berpindah ke halaman berikutnya.
  function handleNextPage() {
    if (currentPage < lastPage) {
      getPosts(currentPage + 1);
    }
  }

  if (isLoading) {
    return <p className="p-8">Loading posts...</p>;
  }

  if (error) {
    return <p className="p-8 text-error">{error}</p>;
  }

  return (
    <main className="min-h-screen bg-base-200 p-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-3xl font-bold">All Posts</h1>

          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="btn btn-outline">
              Dashboard
            </Link>

            <Link href="/posts/create" className="btn btn-primary">
              + Create Post
            </Link>
          </div>
        </div>

        {posts.length === 0 ? (
          <div className="rounded-box bg-base-100 p-8 text-center shadow">
            <p className="text-lg font-medium">Belum ada Post.</p>

            <p className="mt-2 text-base-content/60">
              Silakan buat Post pertama kamu.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
        {/* Navigasi untuk berpindah halaman Post. */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            className="btn btn-outline w-24"
            onClick={handlePreviousPage}
            disabled={currentPage === 1 || isLoading}
          >
            Previous
          </button>

          <span className="text-sm font-medium">
            Page {currentPage} of {lastPage}
          </span>

          <button
            className="btn btn-outline w-24"
            onClick={handleNextPage}
            disabled={currentPage === lastPage || isLoading}
          >
            Next
          </button>
        </div>
      </div>
    </main>
  );
}
