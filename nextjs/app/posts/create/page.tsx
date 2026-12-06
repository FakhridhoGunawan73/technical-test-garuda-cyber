import PostForm from "../../components/PostForm";
import Link from "next/link";

export default function CreatePostPage() {
  // Menampilkan halaman untuk membuat Post baru.
  return (
    <main className="min-h-screen bg-base-200 p-6">
      <div className="mx-auto max-w-2xl">
        <div className="mb-6">
          <Link href="/posts" className="btn btn-ghost btn-sm mb-4">
            ← Back to Posts
          </Link>
          <h1 className="text-3xl font-bold">Create Post</h1>
          <p className="mt-2 text-base-content/60">
            Create a new post by entering a title and content.
          </p>
        </div>

        {/* Menampilkan form pembuatan Post. */}
        <PostForm />
      </div>
    </main>
  );
}
