"use client";

import { getQuizById } from "../../services/lib/api";
import { QuizDetail, QuizDetailQuestion } from "../../services/types";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const parseOptions = (options: string | null) => {
  if (!options) return [];
  try {
    return JSON.parse(options) as string[];
  } catch {
    return [];
  }
};

export default function QuizPage() {
  const router = useRouter();
  const { id } = router.query;
  const [quiz, setQuiz] = useState<QuizDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuiz = async () => {
      if (typeof id !== "string") return;
      try {
        const data = await getQuizById(id);
        setQuiz(data);
      } catch {
        setQuiz(null);
      } finally {
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [id]);

  if (loading) {
    return (
      <div className="rounded-xl border border-white/10 bg-white/5 p-8 text-center">
        <h1 className="text-2xl font-bold">Loading quiz...</h1>
      </div>
    );
  }

  if (!quiz) {
    return (
      <div className="rounded-xl border border-dashed border-white/20 bg-white/5 p-8 text-center">
        <h1 className="text-2xl font-bold">Quiz not found</h1>
      </div>
    );
  }
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
      <Link
        href="/quizzes"
        className="inline-flex text-sm font-medium text-blue-300 transition hover:text-blue-200"
      >
        ← Back to quizzes
      </Link>
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/30 sm:p-8">
        <h1 className="text-3xl font-bold tracking-tight">{quiz.title}</h1>
        <p className="mt-2 text-sm text-slate-400">
          Created at: {quiz.createdAt}
        </p>
        <div className="mt-5 flex flex-col gap-3">
          {quiz.questions.map((question: QuizDetailQuestion) => (
            <div
              key={question.id}
              className="rounded-xl border border-white/10 bg-slate-900/50 p-4"
            >
              <h2 className="text-lg font-semibold text-white">
                {question.title}
              </h2>
              <div className="mt-2 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-blue-500/20 px-2 py-1 text-blue-200">
                  {question.type}
                </span>
                <span className="rounded-full bg-white/10 px-2 py-1 text-slate-200">
                  Order: {question.order}
                </span>
              </div>
              {question.type === "CHECKBOX" && (
                <p className="mt-2 text-sm text-slate-300">
                  Options: {parseOptions(question.options).join(", ")}
                </p>
              )}
              <p className="mt-2 text-xs text-slate-500">
                {question.createdAt}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
