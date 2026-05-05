import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import quizzesRoutes from "./routes/quizzes.js";
dotenv.config();
const PORT = process.env.PORT || 3001;
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/quizzes", quizzesRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
