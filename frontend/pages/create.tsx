"use client";
import { useState } from "react";
import { createQuiz } from "../services/lib/api";
import { useRouter } from "next/router";
import { CreateQuizPayload, QuestionType } from "../services/types";
import Link from "next/link";

type Question = {
  type: QuestionType;
  title: string;
  options: string;
};

export default function CreateQuizPage() {
  const router = useRouter();
  const [quizTitle, setQuizTitle] = useState("");
  const [questions, setQuestions] = useState<Question[]>([
    { type: "BOOLEAN", title: "", options: "" },
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAddQuestion = () => {
    setQuestions((prev) => [
      ...prev,
      { type: "BOOLEAN", title: "", options: "" },
    ]);
  };
  const handleRemoveQuestion = (index: number) => {
    setQuestions((prev) => prev.filter((_, i) => i !== index));
  };
  const handleSubmit = async () => {
    setError(null);
    setIsSubmitting(true);
    if (!quizTitle.trim()) {
      setError("Quiz title is required");
      setIsSubmitting(false);
      return;
    }
    if (questions.length === 0) {
      setError("At least one question is required");
      setIsSubmitting(false);
      return;
    }
    const empty = questions.some((question) => !question.title.trim());
    if (empty) {
      setError("Question title is required");
      setIsSubmitting(false);
      return;
    }

    const payload: CreateQuizPayload = {
      title: quizTitle,
      questions: questions.map((question, index) => ({
        type: question.type,
        title: question.title,
        order: index,
        options:
          question.type === "CHECKBOX"
            ? question.options
                .split(",")
                .map((option) => option.trim())
                .filter(Boolean)
            : [],
      })),
    };
    try {
      const res = await createQuiz(payload);
      if (res?.id) {
        router.push(`/quizzes/${res.id}`);
      } else {
        setError("Failed to create quiz");
      }
    } catch (error) {
      setError("Failed to create quiz");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateQuestion = (
    index: number,
    field: "type" | "title" | "options",
    value: string,
  ) => {
    setQuestions((prev) => {
      return prev.map((q, i) => (i === index ? { ...q, [field]: value } : q));
    });
  };
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
      <Link
        href="/"
        className="inline-flex text-sm font-medium text-blue-300 transition hover:text-blue-200"
      >
        ← Back to home
      </Link>
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/30 sm:p-8">
        <h1 className="text-3xl font-bold tracking-tight">Create Quiz</h1>
        <p className="mt-2 text-sm text-slate-300">
          Add one or more questions and submit your quiz.
        </p>
        <input
          type="text"
          placeholder="Quiz title"
          value={quizTitle}
          onChange={(e) => setQuizTitle(e.target.value)}
          className="mt-5 w-full rounded-lg border border-white/15 bg-slate-900/60 px-3 py-2 text-white outline-none ring-blue-400/50 placeholder:text-slate-400 focus:ring-2"
        />
        <div className="mt-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Questions</h2>
          <button
            type="button"
            onClick={handleAddQuestion}
            className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-500"
          >
            Add question
          </button>
        </div>
        {questions.map((question, index) => (
          <div
            key={index}
            className="mt-3 flex flex-col gap-2 rounded-xl border border-white/10 bg-slate-900/50 p-4"
          >
            <div className="flex items-center justify-between">
              <p className="font-medium text-slate-200">Question {index + 1}</p>
              <button
                type="button"
                onClick={() => handleRemoveQuestion(index)}
                disabled={questions.length === 1}
                className="rounded-md bg-rose-600 px-2.5 py-1 text-sm font-semibold text-white transition hover:bg-rose-500 disabled:opacity-50"
              >
                Remove
              </button>
            </div>
            <select
              value={question.type}
              onChange={(e) =>
                handleUpdateQuestion(
                  index,
                  "type",
                  e.target.value as QuestionType,
                )
              }
              className="rounded-lg border border-white/15 bg-slate-900/60 px-3 py-2 text-white outline-none ring-blue-400/50 focus:ring-2"
            >
              <option value="BOOLEAN">BOOLEAN</option>
              <option value="INPUT">INPUT</option>
              <option value="CHECKBOX">CHECKBOX</option>
            </select>
            <input
              type="text"
              placeholder="Question title"
              value={question.title}
              onChange={(e) =>
                handleUpdateQuestion(index, "title", e.target.value)
              }
              className="rounded-lg border border-white/15 bg-slate-900/60 px-3 py-2 text-white outline-none ring-blue-400/50 placeholder:text-slate-400 focus:ring-2"
            />
            {question.type === "CHECKBOX" && (
              <input
                type="text"
                placeholder="Options (comma separated), e.g. JS, TS, Python"
                value={question.options}
                onChange={(e) =>
                  handleUpdateQuestion(index, "options", e.target.value)
                }
                className="rounded-lg border border-white/15 bg-slate-900/60 px-3 py-2 text-white outline-none ring-blue-400/50 placeholder:text-slate-400 focus:ring-2"
              />
            )}
          </div>
        ))}
        {error && (
          <p className="mt-3 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-300">
            {error}
          </p>
        )}
        <button
          type="button"
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="mt-5 w-full cursor-pointer rounded-lg bg-emerald-600 px-4 py-2.5 font-semibold text-white transition hover:bg-emerald-500 disabled:opacity-50"
        >
          {isSubmitting ? "Creating..." : "Create quiz"}
        </button>
      </div>
    </div>
  );
}
