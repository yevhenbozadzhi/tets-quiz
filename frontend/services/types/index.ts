export type QuestionType = "BOOLEAN" | "INPUT" | "CHECKBOX";

export type CreateQuizPayload = {
  title: string;
  questions: {
    type: QuestionType;
    title: string;
    order: number;
    options?: string[];
  }[];
};

export type QuizListItem = {
  id: string;
  title: string;
  questionsCount: number;
  createdAt?: string;
};

export type QuizDetailQuestion = {
  id: string;
  type: QuestionType;
  title: string;
  order: number;
  options: string | null;
  createdAt?: string;
};

export type QuizDetail = {
  id: string;
  title: string;
  questions: QuizDetailQuestion[];
  createdAt?: string;
};
