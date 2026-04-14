import Link from 'next/link';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-purple-900 to-blue-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <span className="text-purple-600 font-bold text-xl">Q</span>
              </div>
              <span className="font-bold text-xl">Quiz Nova</span>
            </div>
            <p className="text-purple-200 text-sm">
              Test your knowledge with fun and interactive quizzes across various subjects.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-purple-200 hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/quize" className="text-purple-200 hover:text-white transition">
                  Take Quiz
                </Link>
              </li>
              <li>
                <Link href="/leaderboard" className="text-purple-200 hover:text-white transition">
                  Leaderboard
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-purple-200 hover:text-white transition">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Categories</h3>
            <ul className="space-y-2">
              <li className="text-purple-200">📚 Mathematics</li>
              <li className="text-purple-200">🔬 Science</li>
              <li className="text-purple-200">💻 Programming</li>
              <li className="text-purple-200">🌍 General Knowledge</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Get in Touch</h3>
            <ul className="space-y-2 text-purple-200">
              <li className="flex items-center gap-2">
                <span>📧</span> quiznova@example.com
              </li>
              <li className="flex items-center gap-2">
                <span>🐦</span> @quiznova
              </li>
              <li className="flex items-center gap-2">
                <span>💬</span> Support 24/7
              </li>
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-purple-700 mt-8 pt-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-purple-800 rounded-full flex items-center justify-center hover:bg-purple-700 transition">
                📘
              </a>
              <a href="#" className="w-10 h-10 bg-purple-800 rounded-full flex items-center justify-center hover:bg-purple-700 transition">
                🐦
              </a>
              <a href="#" className="w-10 h-10 bg-purple-800 rounded-full flex items-center justify-center hover:bg-purple-700 transition">
                📷
              </a>
              <a href="#" className="w-10 h-10 bg-purple-800 rounded-full flex items-center justify-center hover:bg-purple-700 transition">
                💼
              </a>
            </div>
            
            <p className="text-purple-300 text-sm">
              © {currentYear} Quiz Nova. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;