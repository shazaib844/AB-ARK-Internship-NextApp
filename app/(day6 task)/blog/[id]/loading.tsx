export default function Loading() {
  const commentPlaceholders = Array.from({ length: 3 });

  return (
    <main className="max-w-3xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold mb-4 text-blue-400 animate-pulse bg-gray-300 rounded w-24 h-6"></h2>
      <article className="mb-8 animate-pulse">
        <div className="h-8 bg-gray-300 rounded w-3/4 mb-4"></div>
        <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>{" "}
        <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>{" "}
        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
      </article>

      <section>
        <h2 className="text-2xl font-semibold mb-4 text-blue-300 animate-pulse bg-gray-300 rounded w-32 h-6"></h2>
        <ul className="flex flex-col gap-4">
          {commentPlaceholders.map((_, idx) => (
            <li
              key={idx}
              className="p-4 border rounded bg-gray-50 animate-pulse"
            >
              <div className="h-4 bg-gray-300 rounded w-1/3 mb-2"></div>{" "}
              <div className="h-3 bg-gray-200 rounded w-full mb-1"></div>{" "}
              <div className="h-3 bg-gray-200 rounded w-5/6"></div>{" "}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
