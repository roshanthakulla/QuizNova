
  import Link from 'next/link';
  import React, { useEffect, useState } from 'react';
import axios from 'axios';

  const Result = ({quiz,answers, guestId}) => {

    const [saved, setSaved] = useState(false);

      // calculate result
  const calculateScore = () => {
    let score = 0;

    quiz.forEach((q, i) => {
      if (answers[i] === q.correctAnswer) {
        score++;
      }
    });

    return score;
  };
  const score = calculateScore();

    useEffect(() => {
      if (saved || !guestId) return;

      const saveAttempt = async () => {

        await axios.post("/api/submit-quiz", {
    guestId,
    answers,
    quiz,
  });

        setSaved(true);
      };

      saveAttempt();

    }, [saved, guestId,answers]);


    return (

      <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md mx-auto">
    {/* Header */}
    <div className="text-center mb-6">
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-100 mb-4">
        <span className="text-3xl">📊</span>
      </div>
      <h2 className="text-2xl font-bold text-gray-800">Your Result</h2>
    </div>

    {/* Score Card */}
    <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-center text-white mb-6">
      <p className="text-sm opacity-90 mb-2">Total Score</p>
      <p className="text-5xl font-bold mb-1">
        {score} <span className="text-2xl">/{quiz.length}</span>
      </p>
      <div className="w-full bg-white bg-opacity-30 rounded-full h-2 mt-3">
        <div 
          className="bg-white rounded-full h-2 transition-all"
          style={{ width: `${(score / quiz.length) * 100}%` }}
        ></div>
      </div>
      <p className="text-sm mt-3 font-semibold">
        {((score / quiz.length) * 100).toFixed(0)}% - 
        {score === quiz.length ? " Perfect!" : score >= quiz.length/2 ? " Good Job!" : " Keep Learning!"}
      </p>
    </div>

    {/* Buttons */}
    <div className="flex gap-3">
      <Link href ="/quize">
      <button
        className="flex-1 bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Try Again
      </button>
      </Link>

    </div>
  </div>
    )
  }

  export default Result