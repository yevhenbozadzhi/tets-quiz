"use client";
import Link from "next/link";
import { deleteQuiz, getQuizzes } from "../services/lib/api";
import { QuizListItem } from "../services/types";
import { useEffect, useState } from "react";

export default function MainPage() {
  const [quizzes, setQuizzes] = useState<QuizListItem[]>([]);

  useEffect(() => {
    const fetchQuizzes = async () => {
      const quizzes = await getQuizzes();
      if (quizzes) {
        setQuizzes(quizzes);
      }
    };
    fetchQuizzes();
  }, []);
  if (quizzes.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-white/20 bg-white/5 p-8 text-center">
        <h2 className="text-xl font-semibold">No quizzes yet</h2>
        <p className="mt-2 text-sm text-slate-300">
          Start by creating your first quiz.
        </p>
        <Link
          href="/create"
          className="mt-4 inline-flex rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-500"
        >
          Create Quiz
        </Link>
      </div>
    );
  }

  const handleDeleteQuiz = async (
    e: React.MouseEvent<HTMLButtonElement>,
    id: string,
  ) => {
    e.preventDefault();
    e.stopPropagation();
    await deleteQuiz(id);
    setQuizzes((prev) => prev.filter((quiz) => quiz.id !== id));
  };
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {quizzes.map((quiz: QuizListItem) => (
        <Link
          key={quiz.id}
          href={`/quizzes/${quiz.id}`}
          className="group flex w-full flex-col gap-4 rounded-xl border border-white/10 bg-white/5 p-5 transition hover:-translate-y-0.5 hover:border-blue-400/60 hover:bg-white/10"
        >
          <h2 className="line-clamp-2 text-xl font-bold tracking-tight text-white">
            {quiz.title}
          </h2>
          <p className="text-xs text-slate-400">ID: {quiz.id}</p>
          <div className="flex flex-col gap-2">
            <p className="text-sm text-slate-300">
              Questions: {quiz.questionsCount ?? 0}
            </p>
          </div>
          <div className="flex justify-end">
            <button
              onClick={(e) => handleDeleteQuiz(e, quiz.id)}
              className="cursor-pointer rounded-md bg-rose-600 px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-rose-500"
            >
              Delete Quiz
            </button>
          </div>
        </Link>
      ))}
    </div>
  );
}
