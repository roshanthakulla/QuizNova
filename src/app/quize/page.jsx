'use client'
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Result from '../results/result';
import { difficulties, questionCounts, subjects } from '@/lib/quizOptionsSub';
import { v4 as uuidv4 } from "uuid";


const QuizePage = () => {

    const [quiz, setQuiz] = useState([]);
    const [loading, setLoading] = useState(false);
    const [answers, setAnswers] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [time, setTime] = useState(null)
    const [guestId, setGuestId] = useState("");

    const [subject, setSubject] = useState("JavaScript");
const [difficulty, setDifficulty] = useState("easy");
const [numberOfQuestions, setNumberOfQuestions] = useState(5);



useEffect(() => {
  let id = localStorage.getItem("guestId");
  

  if (!id) {
    id = uuidv4();
    localStorage.setItem("guestId", id);
  }
  console.log('in quize page guestID', id)
  setGuestId(id);
}, []);

  // for timer
  useEffect(() => {
  if ( time === null || time <= 0) return;

  const timer = setInterval(() => {
    setTime((prev) => prev - 1);
  }, 1000);

  return () => clearInterval(timer);
}, [time]);


// Auto submit if time is over
useEffect(() => {
  if (time === 0) {
    // setSubmitted(true);
    handleSubmit();
  }
}, [time]);

 


    const generateQuiz = async () => {
        if (!guestId) return
        try {
            
            setLoading(true);
            const res = await axios.post("/api/generate-quize", {
                subject,
                difficulty,
                numberOfQuestions,
                guestId
            });
    
            setQuiz(res.data.quiz);
            setLoading(false);
            setSubmitted(false)
            setAnswers({})
            setTime(60)
        } catch (error) {
            console.log(error)
        }
        finally{
            setLoading(false)
        }

    };

    // Submit answer
    const handleAnswer = (qIndex, selectedOption) => {
        setAnswers((prev) => ({
            ...prev,
            [qIndex]: selectedOption,
        }));
    };

    const handleSubmit = async () => {
         if (!guestId) return;
  try {
    await axios.post("/api/submit-quiz", {
      guestId,
      answers,
      quiz,
    });

    setSubmitted(true); 
  } catch (error) {
    console.error(error);
  }
};

return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-6">
        {/* Timer Display */}
        {time !== null && (
            <div className={`fixed top-20 right-6 bg-gray-300 rounded-xl shadow-lg px-6 py-3 border-l-4 ${time <= 10 ? 'border-red-500 animate-pulse' : 'border-indigo-500'}`}>
                <p className={`font-bold ${time <= 10 ? 'text-red-600' : 'text-gray-700'}`}>
                    ⏱️ Time Left: {time}s
                </p>
            </div>
        )}
        {quiz?.length <=0 &&
        
        // {/* Quiz Configuration Card */}
        <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8 mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                📚 Quiz Configuration
            </h2>
            
            <div className="space-y-5">
                {/* Subject Select */}
                <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700 flex items-center gap-2">
                        <span className="text-indigo-500">📖</span> Select Subject
                    </label>
                    <select
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition bg-white"
                    >
                        {subjects.map((s, i) => (
                            <option key={i} value={s}>
                                {s}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Difficulty Select */}
                <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700 flex items-center gap-2">
                        <span className="text-yellow-500">⚡</span> Difficulty Level
                    </label>
                    <select
                        value={difficulty}
                        onChange={(e) => setDifficulty(e.target.value)}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition bg-white"
                    >
                        {difficulties.map((d, i) => (
                            <option key={i} value={d}>
                                {d}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Number of Questions Select */}
                <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700 flex items-center gap-2">
                        <span className="text-green-500">🔢</span> Number of Questions
                    </label>
                    <select
                        value={numberOfQuestions}
                        onChange={(e) => setNumberOfQuestions(Number(e.target.value))}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition bg-white"
                    >
                        {questionCounts.map((n, i) => (
                            <option key={i} value={n}>
                                {n} Questions
                            </option>
                        ))}
                    </select>
                </div>

                {/* Generate Button */}
                <button
                    onClick={generateQuiz}
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 
                             text-white font-semibold py-3 rounded-xl mt-4
                             shadow-lg hover:shadow-xl hover:scale-[1.02] 
                             transition-all duration-300 ease-in-out
                             disabled:opacity-50 disabled:cursor-not-allowed
                             flex items-center justify-center gap-2"
                >
                    {loading ? (
                        <>
                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Generating Quiz...
                        </>
                    ) : (
                        <>
                            🚀 Generate Quiz
                        </>
                    )}
                </button>
            </div>
        </div>
        }


        {/* Loading State */}
        {loading && (
            <div className="text-center py-8">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                <p className="mt-4 text-gray-600">Loading your quiz...</p>
            </div>
        )}

        {/* Quiz Questions */}
        {!loading && Array.isArray(quiz) && quiz.length > 0 && (
            <div className="max-w-3xl w-full space-y-4 mb-6">
                <div className="bg-white rounded-xl shadow-lg p-6 mb-4">
                    <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <span className="text-indigo-500">📝</span> Quiz Questions
                        <span className="text-sm font-normal text-gray-500 ml-auto">
                            {quiz.length} Questions
                        </span>
                    </h3>
                </div>

                {quiz.map((q, i) => (
                    <div key={i} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 border-b">
                            <p className="font-bold text-gray-800 text-lg">
                                Question {i + 1}
                            </p>
                            <p className="text-gray-700 mt-1">{q.question}</p>
                        </div>
                        
                        <div className="p-4 space-y-2">
                            {q.options.map((opt, idx) => (
                                <label 
                                    key={idx} 
                                    className={`flex items-center p-3 rounded-lg cursor-pointer transition-all
                                        ${answers[i] === opt 
                                            ? 'bg-indigo-50 border-2 border-indigo-500' 
                                            : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                                        }`}
                                >
                                    <input
                                        type="radio"
                                        name={`question-${i}`}
                                        value={opt}
                                        checked={answers[i] === opt}
                                        onChange={() => handleAnswer(i, opt)}
                                        className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                                    />
                                    <span className="ml-3 text-gray-700">{opt}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        )}

        {/* Submit Button */}
        {!loading && quiz.length > 0 && !submitted && (
            <div className="fixed bottom-6 right-6">
                <button
                    onClick={handleSubmit}
                    className="bg-gradient-to-r from-green-500 to-emerald-600 
                             text-white font-bold py-3 px-8 rounded-full 
                             shadow-lg hover:shadow-xl hover:scale-105 
                             transition-all duration-300 ease-in-out
                             flex items-center gap-2"
                >
                    <span>✓</span> Submit Quiz
                </button>
            </div>
        )}

        {/* Results */}
        {submitted && <Result quiz={quiz} answers={answers} guestId={guestId} />}
    </div>
);
}

export default QuizePage