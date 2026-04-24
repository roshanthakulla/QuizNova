import mongoose from "mongoose";

const ResultSchema = new mongoose.Schema({
  guestId: {
    type: String,
    required: true,
  },
  score: Number,
  numberOfQuestions: Number,
  subject: String,
  difficulty: String,
  answers: [
    {
      question: String,
      selected: String,
      correct: String,
    }
  ],
}, { timestamps: true });

export default mongoose.models.Result || mongoose.model("Result", ResultSchema);
