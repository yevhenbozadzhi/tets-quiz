import { Router } from "express";
import {
  createQuiz,
  getQuiz,
  getQuizById,
  deleteQuiz,
} from "../controllers/quizzes.js";

const router = Router();
router.post("/", createQuiz);
router.get("/", getQuiz);
router.get("/:id", getQuizById);
router.delete("/:id", deleteQuiz);
export default router;
