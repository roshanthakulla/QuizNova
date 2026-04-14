"use client";
import Link from "next/link";


export default function Home() {

 
  return (


    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-700 via-purple-600 to-blue-600 text-white px-4">
  
  {/* Animated Background Elements */}
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
    <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
  </div>

  {/* Main Content */}
  <div className="relative z-10 text-center">
    {/* Icon */}
    <div className="mb-6">
      <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-white bg-opacity-20 backdrop-blur-lg shadow-lg">
        <span className="text-5xl">✨</span>
      </div>
    </div>

    {/* Title */}
    <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
      Quiz Nova
    </h1>
    
    {/* Subtitle */}
    <p className="text-lg md:text-xl text-purple-100 mb-8 max-w-md">
      Practice quizzes and test your knowledge, interactive challenges.
    </p>

    {/* Features */}
    <div className="flex flex-wrap justify-center gap-4 mb-10">
      <div className="flex items-center gap-2 bg-white bg-opacity-20 rounded-full px-4 py-2 backdrop-blur-sm">
        <span>📚</span>
        <span className="text-sm text-black">Multiple Subjects</span>
      </div>
      <div className="flex items-center gap-2 bg-white bg-opacity-20 rounded-full px-4 py-2 backdrop-blur-sm">
        <span>⚡</span>
        <span className="text-sm  text-black">Different Levels</span>
      </div>
      <div className="flex items-center gap-2 bg-white bg-opacity-20 rounded-full px-4 py-2 backdrop-blur-sm">
        <span>🏆</span>
        <span className="text-sm  text-black">Track Progress</span>
      </div>
    </div>

    {/* Start Button */}
    <Link href="/quize">
      <button className="group relative px-8 py-3 bg-white text-purple-600 font-bold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 cursor-pointer overflow-hidden">
        <span className="relative z-10 flex items-center gap-2">
          🚀 Start Quiz
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </span>
        <div className="absolute inset-0 bg-gradient-to-r from-purple-100 to-blue-100 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </button>
    </Link>

    {/* Footer Note */}
    <p className="text-purple-200 text-sm mt-12">
      No signup required • Free forever
    </p>
  </div>
</div>
  );
}
