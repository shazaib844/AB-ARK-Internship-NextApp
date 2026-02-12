import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[20vh] gap-5 pt-10 text-center px-4">
      <h1 className="text-4xl font-bold">Welcome to the Contact / Messages App</h1>
      <p className="text-gray-500">
        Explore pages:{" "}
        <Link
          href="/contact"
          className="text-blue-500 hover:underline mx-2"
        >
          Contact Page
        </Link>
        |
        <Link
          href="/messages"
          className="text-red-500 hover:underline mx-2"
        >
          Messages Page
        </Link>
      </p>
    </main>
  );
}
