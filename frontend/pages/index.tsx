import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <section className="w-full max-w-2xl rounded-2xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/30">
        <p className="text-sm font-medium uppercase tracking-wider text-blue-300">
          Full-Stack JS Assessment
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
          Quiz Builder
        </h1>
        <p className="mt-4 text-slate-300">
          Create custom quizzes with multiple question types, manage your quiz
          list, and inspect quiz details in one clean interface.
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <Link
            href="/quizzes"
            className="rounded-lg border border-white/15 bg-white/10 px-4 py-3 text-center font-semibold text-white transition hover:bg-white/20"
          >
            View Quizzes
          </Link>
          <Link
            href="/create"
            className="rounded-lg bg-blue-600 px-4 py-3 text-center font-semibold text-white transition hover:bg-blue-500"
          >
            Create Quiz
          </Link>
        </div>
      </section>
    </div>
  );
}
