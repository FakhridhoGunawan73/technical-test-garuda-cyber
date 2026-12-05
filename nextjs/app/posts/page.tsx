"use client";

import { useEffect, useState } from "react";
import type { Post, PostResponse } from "../types/post";
import PostCard from "../components/PostCard";

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getPosts() {
      try {
        const response = await fetch("/api/posts");

        const result: PostResponse = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Gagal mengambil data Post.");
        }

        setPosts(result.data.data);
      } catch (error) {
        setError(error instanceof Error ? error.message : "Terjadi kesalahan.");
      } finally {
        setIsLoading(false);
      }
    }

    getPosts();
  }, []);

  if (isLoading) {
    return <p className="p-8">Loading posts...</p>;
  }

  if (error) {
    return <p className="p-8 text-error">{error}</p>;
  }

  return (
    <main className="min-h-screen bg-base-200 p-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-6 text-3xl font-bold">My Posts</h1>

        {posts.length === 0 ? (
          <div className="rounded-box bg-base-100 p-8 text-center shadow">
            <p className="text-lg font-medium">Belum ada Post.</p>

            <p className="mt-2 text-base-content/60">
              Silakan buat Post pertama kamu.
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
