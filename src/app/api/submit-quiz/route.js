

import resultModel from "@/app/model/result.model";
import { dbConnect } from "@/lib/dbConnect";

export async function POST(req) {
  try {
    await dbConnect();

 const body = await req.json();
     const { subject, difficulty, numberOfQuestions, guestId, answers, quiz } = body;


     console.log("Guest ID from frontend:", guestId);
     const formattedAnswers = Object.keys(answers).map((key) => ({
  questionIndex: Number(key),
  selected: answers[key],
  correct: quiz[key]?.correctAnswer,
}));
let score = 0;

formattedAnswers.forEach((ans) => {
  if (ans.selected === ans.correct) {
    score++;
  }
});


   const attempt = await resultModel.create({
  guestId,
  subject,
  difficulty,
  numberOfQuestions,
  score,
  answers: formattedAnswers,
});


    return Response.json({ success: true, attempt });

  } catch (error) {
    console.error("ERROR:", error);
    return Response.json({ success: false, message: error.message });
  }
}
