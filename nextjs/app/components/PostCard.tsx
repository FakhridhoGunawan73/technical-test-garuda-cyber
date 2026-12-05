import Link from "next/link";
import type { Post } from "../types/post";

type PostCardProps = {
  post: Post;
};

export default function PostCard({ post }: PostCardProps) {
  // Menampilkan informasi Post dan navigasi menuju halaman detail.
  return (
    <article className="rounded-box bg-base-100 p-6 shadow">
      <h2 className="line-clamp-2 min-h-[3.5rem] text-xl font-bold">
        <Link href={`/posts/${post.id}`} className="hover:text-primary">
          {post.title}
        </Link>
      </h2>

      <p className="mt-3 min-h-[4.5rem] line-clamp-3 text-base-content/70">
        {post.content}
      </p>

      <div className="mt-4 text-sm text-base-content/50">
        Author: {post.user.name}
      </div>

      <Link
        href={`/posts/${post.id}`}
        className="btn btn-outline btn-sm mt-4 self-start"
      >
        Lihat Detail
      </Link>
    </article>
  );
}
