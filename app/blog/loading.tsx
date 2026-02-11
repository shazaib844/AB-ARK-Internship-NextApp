export default function Loading() {
  const placeholders = Array.from({ length: 5 });

  return (
    <main className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-center animate-pulse text-gray-400">
        Loading Posts...
      </h1>
      <ul className="flex flex-col gap-4">
        {placeholders.map((_, idx) => (
          <li
            key={idx}
            className="p-4 border rounded bg-gray-100 animate-pulse"
          >
            <div className="h-6 bg-gray-300 rounded w-3/4 mb-2"></div>{" "}
            <div className="h-4 bg-gray-200 rounded w-full mb-1"></div>{" "}
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
          </li>
        ))}
      </ul>
    </main>
  );
}
