import { createQuizSchema } from "../validators/quizzes.js";
import {
  createQuizService,
  getQuizService,
  getQuizByIdService,
  deleteQuizService,
} from "../services/quizzes.js";

export const createQuiz = async (req, res) => {
  try {
    const validatedBody = createQuizSchema.safeParse(req.body);
    if (!validatedBody.success) {
      return res.status(400).json({ error: validatedBody.error.message });
    }
    const { title, questions } = validatedBody.data;
    const quiz = await createQuizService(title, questions);
    res.status(201).json(quiz);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getQuiz = async (req, res) => {
  try {
    const quizzes = await getQuizService();
    res.status(200).json(quizzes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getQuizById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: "Quiz ID is required" });
    }
    const quiz = await getQuizByIdService(id);
    if (!quiz) {
      return res.status(404).json({ error: "Quiz not found" });
    }
    res.status(200).json(quiz);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const deleteQuiz = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: "Quiz ID is required" });
    }
    const quiz = await deleteQuizService(id);
    res.status(200).json(quiz);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};
