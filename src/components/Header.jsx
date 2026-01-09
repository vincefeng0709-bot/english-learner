import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="bg-gradient-to-r from-green-500 to-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6 flex justify-between items-center">
        <h1 className="text-3xl md:text-4xl font-bold">EnglishLearner</h1>
        <nav className="space-x-6 text-lg">
          <Link to="/" className="hover:underline">首页</Link>
          <Link to="/progress" className="hover:underline">我的进度</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;