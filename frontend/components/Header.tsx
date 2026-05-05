"use client";
import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/80 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-center gap-2 px-4 py-3 sm:justify-between">
        <Link
          href="/"
          className="hidden text-sm font-semibold tracking-wide text-slate-300 sm:block"
        >
          Quiz Builder
        </Link>
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="rounded-md px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            Home
          </Link>
          <Link
            href="/quizzes"
            className="rounded-md px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            Quizzes
          </Link>
          <Link
            href="/create"
            className="rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-500"
          >
            Create Quiz
          </Link>
        </div>
      </nav>
    </header>
  );
}
