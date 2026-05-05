import { CreateQuizPayload } from "../types";

export const getQuizzes = async () => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}`);
    if (!res.ok) {
      throw new Error("Failed to fetch quizzes");
    }
    const data = await res.json();
    return data;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to fetch quizzes");
  }
};

export const createQuiz = async (payload: CreateQuizPayload) => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      throw new Error("Failed to create quiz");
    }
    const data = await res.json();
    return data;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to create quiz");
  }
};

export const deleteQuiz = async (id: string) => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (!res.ok) {
      throw new Error("Failed to delete quiz");
    }
    const data = await res.json();
    return data;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to delete quiz");
  }
};

export const getQuizById = async (id: string) => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/${id}`);
    if (!res.ok) {
      throw new Error("Failed to fetch quiz");
    }
    const data = await res.json();
    return data;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to fetch quiz");
  }
};
