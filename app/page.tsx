import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[20vh] gap-5 pt-10 text-center">
      <h1 className="text-4xl font-bold">Welcome to My Blog</h1>
      <p className="text text-gray-500">
        Explore posts on the{" "}
        <Link href="/blog" className="text-blue-400 hover:underline">
          Blog Page
        </Link>
        .
      </p>
    </main>
  );
}
