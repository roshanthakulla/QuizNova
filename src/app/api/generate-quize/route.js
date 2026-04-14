import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function POST(req) {
  try {
    const { subject, difficulty, numberOfQuestions } = await req.json();

    const prompt = `
    Generate ${numberOfQuestions} MCQ questions on ${subject} (${difficulty} level).

    Return ONLY JSON:
    [
      {
        "question": "",
        "options": ["A", "B", "C", "D"],
        "correctAnswer": ""
      }
    ]
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    const text = response.text;

    // Clean JSON
    const cleanText = text.replace(/```json|```/g, "").trim();

    let quiz = [];
    try {
      quiz = JSON.parse(cleanText);
    } catch (err) {
      console.log("RAW AI:", text);
      throw new Error("Invalid JSON from AI");
    }

    return Response.json({ success: true, quiz });

  } catch (error) {
    console.error("ERROR:", error);
    return Response.json({ success: false, message: error.message });
  }
}
