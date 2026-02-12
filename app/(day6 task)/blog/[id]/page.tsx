import { getPostById, getComments } from "@/lib/(day6 lib)/api";

type Props = {
  params: { id: string };
};

export default async function PostPage({ params }: Props) {
  const { id } = await params;

  if (!id) {
    return <p className="text-center py-8 text-red-500">Invalid post ID</p>;
  }

  const post = await getPostById(id);
  const comments = await getComments(id);

  return (
    <main className="max-w-3xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold mb-4 text-blue-400">Post</h2>
      <article className="mb-8">
        <h1 className="text-3xl font-bold mb-4 text text-blue-400">
          {post.title}
        </h1>
        <p className="text-gray-700">{post.body}</p>
      </article>

      <section>
        <h2 className="text-2xl font-semibold mb-4 text-blue-300">Comments</h2>
        <ul className="flex flex-col gap-4">
          {comments.map((comment) => (
            <li key={comment.id} className="p-4 border rounded bg-gray-50">
              <p className="font-semibold text-blue-300">{comment.email}</p>
              <p className="text-gray-700 mt-1">{comment.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
