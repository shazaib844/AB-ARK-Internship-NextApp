"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { data: session, status } = useSession();
  const router = useRouter();

  return (
    <nav className="w-full flex items-center justify-between px-6 py-4 border-b mb-6">
      <Link href="/" className="font-bold text-lg">
        My Notes App
      </Link>

      <div>
        {status === "loading" ? null : session ? (
          <>
            <span className="mr-4">
              Hello, {session.user?.name || session.user?.email}
            </span>

            <button
              onClick={() => signOut({ callbackUrl: "/auth/sign-in" })}
              className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
            >
              Log out
            </button>
          </>
        ) : (
          <button
            onClick={() => router.push("/auth/sign-in")}
            className="bg-black text-white px-4 py-2 rounded"
          >
            Sign in
          </button>
        )}
      </div>
    </nav>
  );
}
