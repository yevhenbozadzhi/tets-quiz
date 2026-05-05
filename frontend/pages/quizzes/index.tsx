"use client";
import Link from "next/link";
import MainPage from "../../components/MainPage";

export default function QuizzesPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">All Quizzes</h1>
          <p className="mt-1 text-sm text-slate-300">
            Browse created quizzes and open details.
          </p>
        </div>
        <Link
          href="/create"
          className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-500"
        >
          Create Quiz
        </Link>
      </div>
      <MainPage />
    </div>
  );
}
