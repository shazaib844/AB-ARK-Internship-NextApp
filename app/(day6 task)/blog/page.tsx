// app/blog/page.tsx
import Link from "next/link";
import { getPosts, Post } from "@/lib/(day6 lib)/api";

export default async function BlogPage() {
  const posts: Post[] = await getPosts();

  return (
    <main className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-center">All Posts</h1>
      <ul className="flex flex-col gap-4">
        {posts.map((post) => (
          <li
            key={post.id}
            className="p-4 border rounded hover:shadow-lg transition-shadow"
          >
            <Link href={`/blog/${post.id}`} className="text-xl font-semibold text-blue-600 hover:underline">
              {post.title}
            </Link>
            <p className="text-gray-700 mt-2">{post.body.substring(0, 100)}...</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
