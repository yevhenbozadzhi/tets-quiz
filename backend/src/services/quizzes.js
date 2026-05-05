import prisma from "../prisma.js";

export const createQuizService = async (title, questions) => {
  try {
    const quiz = await prisma.quiz.create({
      data: {
        title,
        questions: {
          create: questions.map((question, index) => ({
            type: question.type,
            title: question.title,
            order: question.order,
            options: Array.isArray(question.options)
              ? JSON.stringify(question.options)
              : null,
          })),
        },
      },
    });
    return quiz;
  } catch (error) {
    throw new Error("Failed to create quiz");
  }
};

export const getQuizService = async () => {
  try {
    const quizzes = await prisma.quiz.findMany({
      include: {
        _count: {
          select: {
            questions: true,
          },
        },
      },
    });
    return quizzes.map((quiz) => ({
      id: quiz.id,
      title: quiz.title,
      questionsCount: quiz._count.questions,
    }));
  } catch (error) {
    console.error(error);
    throw new Error("Internal server error");
  }
};

export const getQuizByIdService = async (id) => {
  try {
    const quiz = await prisma.quiz.findUnique({
      where: {
        id,
      },
      include: {
        questions: true,
      },
    });
    return quiz;
  } catch (error) {
    console.error(error);
    throw new Error("Internal server error");
  }
};

export const deleteQuizService = async (id) => {
  try {
    const quiz = await prisma.quiz.delete({
      where: {
        id,
      },
    });
    return quiz;
  } catch (error) {
    console.error(error);
    throw new Error("Internal server error");
  }
};
