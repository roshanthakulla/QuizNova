import Link from 'next/link';

const Leaderboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        
        {/* Coming Soon Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full mb-6 shadow-lg">
            <span className="text-5xl">🏆</span>
          </div>
          
          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-800 mb-3">
            Leaderboard
          </h1>
          
          {/* Message */}
          <div className="bg-purple-50 rounded-xl p-6 mb-6">
            <p className="text-purple-800 font-semibold text-lg mb-2">
              🚀 Coming Soon!
              </p>
            <p className="text-gray-600">
              We're working hard to bring you an exciting leaderboard feature.  
              Soon you'll be able to compete with others and see top scores!
            </p>
          </div>
          
          {/* Fun Fact */}
          <div className="text-sm text-gray-500 mb-6">
            💡 Meanwhile, keep practicing and improve your scores!
          </div>
          
          {/* Back Button */}
          <Link href="/">
            <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold px-6 py-2 rounded-lg hover:shadow-lg transform hover:scale-105 transition">
              ← Back to Home
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;