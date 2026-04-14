import Link from 'next/link';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-12 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">About Quiz Nova</h1>
          <p className="text-gray-600">Simple. Fun. Free.</p>
        </div>

        <div className="space-y-6 text-gray-600 leading-relaxed">
          <p>
            <span className="font-semibold text-purple-600">Quiz Nova</span> is a free quiz platform 
            where you can test your knowledge on various topics.
          </p>

          <p>
            Choose from different subjects, difficulty levels, and number of questions. 
            Answer within the time limit and get instant results!
          </p>

          <div className="bg-purple-50 p-4 rounded-lg">
            <p className="text-center font-semibold text-purple-800">
              ✨ No signup required • 100% Free • Start instantly ✨
            </p>
          </div>
        </div>

        <div className="text-center mt-8">
          <Link href="/quize">
            <button className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition">
              Take a Quiz →
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;